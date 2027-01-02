import { expect } from 'chai';
import request from 'supertest';
import app from '../app';

describe('Health Check API', () => {
  it('GET /health should return 200 and database connected', async () => {
    const res = await request(app).get('/health');

    expect(res.status).to.equal(200);
    expect(res.body).to.have.property('status', 'ok');
    expect(res.body).to.have.property('database', 'connected');
  });
});