import {
  ForbiddenException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets, Repository, SelectQueryBuilder } from 'typeorm';
import { Product } from './product.entity';
import { MqttService } from '../mqtt/mqtt.service';
import { CardsService } from '../cards/cards.service';
import { ShopsService } from '../shops/shops.service';
import { CreateProductWithUserDto, EditProductDto } from './product.dto';
import { ProductError } from './product-errors.enum';
import { Request, Response } from '../../common/interfaces';
import { Notification, Sort } from '../../common/enums';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
    private mqttService: MqttService,
    private cardsService: CardsService,
    private shopsService: ShopsService,
  ) {}

  async getMainProducts(req: Request): Promise<Response<Product>> {
    const [data, total] =
      await this.getProductsQueryBuilder(req).getManyAndCount();
    return { data, total };
  }

  async getMyProducts(myId: number, req: Request): Promise<Response<Product>> {
    const [data, total] = await this.getProductsQueryBuilder(req)
      .innerJoin('sellerCard.cardUsers', 'sellerCardUsers')
      .andWhere('sellerCardUsers.userId = :myId', { myId })
      .getManyAndCount();
    return { data, total };
  }

  async getAllProducts(req: Request): Promise<Response<Product>> {
    const [data, total] =
      await this.getProductsQueryBuilder(req).getManyAndCount();
    return { data, total };
  }

  async createProduct(dto: CreateProductWithUserDto): Promise<void> {
    await this.shopsService.throwIfNotShopOwner(dto.shopId, dto.userId);
    const product = await this.create(dto);
    this.mqttService.publishNotification(
      dto.userId,
      0,
      product.id,
      Notification.CREATE_PRODUCT,
    );
  }

  async editMyProduct(
    myId: number,
    productId: number,
    dto: EditProductDto,
  ): Promise<void> {
    const product = await this.throwIfNotProductOwner(productId, myId);
    await this.editProduct(product, dto);
  }

  async editUserProduct(productId: number, dto: EditProductDto): Promise<void> {
    const product = await this.throwIfProductNotFound(productId);
    await this.editProduct(product, dto);
  }

  private async editProduct(
    product: Product,
    dto: EditProductDto,
  ): Promise<void> {
    await this.edit(product.id, dto);
  }

  async deleteMyProduct(myId: number, productId: number): Promise<void> {
    const product = await this.throwIfNotProductOwner(productId, myId);
    await this.deleteProduct(product);
  }

  async deleteUserProduct(productId: number): Promise<void> {
    const product = await this.throwIfProductNotFound(productId);
    await this.deleteProduct(product);
  }

  private async deleteProduct(product: Product): Promise<void> {
    await this.delete(product.id);
    this.mqttService.unpublishNotification(
      product.userId,
      0,
      product.id,
      Notification.CREATE_PRODUCT,
    );
  }

  async throwIfProductNotFound(productId: number): Promise<Product> {
    const product = await this.findProductById(productId);
    if (!product) {
      throw new NotFoundException(ProductError.NOT_FOUND);
    }
    return product;
  }

  async throwIfNotProductOwner(
    productId: number,
    userId: number,
  ): Promise<Product> {
    const product = await this.throwIfProductNotFound(productId);
    const isCardUser = await this.cardsService.isCardUser(
      product.shop.cardId,
      userId,
    );
    if (!isCardUser) {
      throw new ForbiddenException(ProductError.NOT_OWNER);
    }
    return product;
  }

  private findProductById(id: number): Promise<Product | null> {
    return this.productsRepository.findOne({
      relations: { shop: true },
      where: { id },
    });
  }

  private async create(dto: CreateProductWithUserDto): Promise<Product> {
    try {
      const product = this.productsRepository.create({
        shopId: dto.shopId,
        userId: dto.userId,
        item: dto.item,
        description: dto.description,
        amount: dto.amount,
        unit: dto.unit,
        price: dto.price,
      });
      await this.productsRepository.save(product);
      return product;
    } catch (error) {
      throw new InternalServerErrorException(ProductError.CREATE_FAILED);
    }
  }

  private async edit(id: number, dto: EditProductDto): Promise<void> {
    try {
      await this.productsRepository.update(
        { id },
        {
          item: dto.item,
          description: dto.description,
          amount: dto.amount,
          unit: dto.unit,
          price: dto.price,
        },
      );
    } catch (error) {
      throw new InternalServerErrorException(ProductError.EDIT_FAILED);
    }
  }

  private async delete(id: number): Promise<void> {
    try {
      await this.productsRepository.softDelete({ id });
    } catch (error) {
      throw new InternalServerErrorException(ProductError.DELETE_FAILED);
    }
  }

  private getProductsQueryBuilder(req: Request): SelectQueryBuilder<Product> {
    return this.productsRepository
      .createQueryBuilder('product')
      .select([
        'product.id',
        'product.item',
        'product.description',
        'product.amount',
        'product.unit',
        'product.price',
        'product.createdAt',
      ])
      .innerJoin('product.shop', 'shop')
      .addSelect(['shop.id', 'shop.name', 'shop.x', 'shop.y'])
      .innerJoin('shop.card', 'sellerCard')
      .addSelect(['sellerCard.id', 'sellerCard.name'])
      .innerJoin('product.user', 'sellerUser')
      .addSelect(['sellerUser.id', 'sellerUser.nick', 'sellerUser.avatar'])
      .where(
        new Brackets(
          (qb) => req.id && qb.where('product.id = :id', { id: req.id }),
        ),
      )
      .andWhere(
        new Brackets(
          (qb) =>
            req.user &&
            qb.where('product.userId = :userId', { userId: req.user }),
        ),
      )
      .andWhere(
        new Brackets(
          (qb) =>
            req.item && qb.where('product.item = :item', { item: req.item }),
        ),
      )
      .orderBy({
        ...(req.sort === Sort.ASC && { 'product.price': 'ASC' }),
        ...(req.sort === Sort.DESC && { 'product.price': 'DESC' }),
        'product.id': 'DESC',
      })
      .skip(req.skip)
      .take(req.take);
  }
}
