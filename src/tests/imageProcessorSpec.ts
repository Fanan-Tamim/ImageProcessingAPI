import fs from 'fs';
import path from 'path';
import { resizeImage } from '../utils/imageProcessor';

describe('Image Processing Utility - resizeImage', () => {
  const originalImage = path.join(__dirname, '../../images/original/fjord.jpg');
  const resizedDir = path.join(__dirname, '../../images/resized');
  const resizedImage = path.join(resizedDir, 'fjord-100x100.jpg');

  afterEach(() => {
    // Clean up any test-resized images
    if (fs.existsSync(resizedImage)) {
      fs.unlinkSync(resizedImage);
    }
  });

  it('should resize an image and save to disk with valid inputs', async () => {
    await resizeImage(originalImage, resizedImage, 100, 100);

    // Verify that the file exists
    expect(fs.existsSync(resizedImage)).toBeTrue();

    // Verify file size is smaller than original
    const originalStats = fs.statSync(originalImage);
    const resizedStats = fs.statSync(resizedImage);
    expect(resizedStats.size).toBeLessThan(originalStats.size);
  });

  it('should throw an error if input file does not exist', async () => {
    const invalidInput = path.join(__dirname, '../../images/original/notfound.jpg');
    let errorOccurred = false;

    try {
      await resizeImage(invalidInput, resizedImage, 100, 100);
    } catch (err) {
      console.log(err);
      errorOccurred = true;
    }

    expect(errorOccurred).toBeTrue();
    expect(fs.existsSync(resizedImage)).toBeFalse();
  });

  it('should throw an error if width or height is invalid', async () => {
    let errorOccurred = false;

    try {
      await resizeImage(originalImage, resizedImage, -50, 0);
    } catch (err) {
      console.log(err);
      errorOccurred = true;
    }

    expect(errorOccurred).toBeTrue();
    expect(fs.existsSync(resizedImage)).toBeFalse();
  });
});
