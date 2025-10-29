import supertest from 'supertest';
import express from 'express';
import imageRoutes from '../routes/imageRoutes';

const app = express();
app.use('/images', imageRoutes);

describe('Image API Endpoint Tests', () => {
  const request = supertest(app);

  it('should resize an existing image with valid width and height', async () => {
    const response = await request
      .get('/images')
      .query({ filename: 'fjord.jpg', width: 200, height: 200 });
    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/image/);
  });

  it('should return 400 for missing filename', async () => {
    const response = await request.get('/images').query({ width: 200, height: 200 });
    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Missing filename parameter');
  });

  it('should return 400 for missing width or height', async () => {
    const response = await request.get('/images').query({ filename: 'example.jpg' });
    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Missing width or height parameter');
  });

  it('should return 404 for non-existent image', async () => {
    const response = await request
      .get('/images')
      .query({ filename: 'notfound.jpg', width: 100, height: 100 });
    expect(response.status).toBe(404);
    expect(response.body.error).toBe('Original image not found');
  });

  it('should return 400 for non-positive width or height', async () => {
    const response = await request
      .get('/images')
      .query({ filename: 'fjord.jpg', width: -50, height: 0 });
    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Width and height must be positive numbers greater than zero');
  });
});
