import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from '../src/app.module';
import { Tokens } from '../src/common/interfaces';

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

  let user: Tokens;

  describe('Auth', () => {
    it('POST /auth/register', () => {
      return request(app.getHttpServer())
        .post('/auth/register')
        .send({ nick: 'User', password: '12345678' })
        .expect(201)
        .then((res) => (user = res.body));
    });

    it('POST /auth/logout', () => {
      return request(app.getHttpServer())
        .post('/auth/logout')
        .set('Authorization', `Bearer ${user.access}`)
        .expect(201);
    });

    it('POST /auth/login', () => {
      return request(app.getHttpServer())
        .post('/auth/login')
        .send({ nick: 'User', password: '12345678' })
        .expect(201)
        .then((res) => (user = res.body));
    });

    it('POST /auth/refresh', () => {
      return request(app.getHttpServer())
        .post('/auth/refresh')
        .set('Authorization', `Bearer ${user.refresh}`)
        .expect(201)
        .then((res) => (user = res.body));
    });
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
        .set('Authorization', `Bearer ${user.access}`)
        .expect((res) => expect(res.body.data.length).toBeGreaterThan(0));
    });

    it('GET /users/all/select', () => {
      return request(app.getHttpServer())
        .get('/users/all/select')
        .expect((res) => expect(res.body.length).toBeGreaterThan(0));
    });
  });
});
