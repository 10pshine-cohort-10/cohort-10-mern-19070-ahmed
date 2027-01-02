import { expect } from 'chai';
import request from 'supertest';
import app from '../app';

describe('Notes API Auth Protection', () => {
  it('GET /api/notes without token should return 401', async () => {
    const res = await request(app).get('/api/notes');

    expect(res.status).to.equal(401);
    expect(res.body).to.have.property('status', 'error');
  });

  it('POST /api/notes without token should return 401', async () => {
    const res = await request(app)
      .post('/api/notes')
      .send({ title: 'Test', content: 'Unauthorized note' });

    expect(res.status).to.equal(401);
    expect(res.body).to.have.property('status', 'error');
  });
});