import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from '../src/app.module';

describe('App', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('Users', () => {
    it('GET /users', () => {
      return request(app.getHttpServer())
        .get('/users')
        .expect((res) => expect(res.body.data.length).toBeGreaterThan(0));
    });

    it('GET /users/all', () => {
      return request(app.getHttpServer())
        .get('/users/all')
        .expect((res) => expect(res.body.data.length).toBeGreaterThan(0));
    });

    it('GET /users/all/select', () => {
      return request(app.getHttpServer())
        .get('/users/all/select')
        .expect((res) => expect(res.body.length).toBeGreaterThan(0));
    });
  });
});
