const request = require('supertest');
const app = require('../app');

describe('Express App', () => {
  it('GET / should return correct message', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain('Npm OK');
  });
});