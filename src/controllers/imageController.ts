import { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { resizeImage } from '../utils/imageProcessor';

export const processImage = async (req: Request, res: Response) => {
  try {
    const { filename, width, height } = req.query;

    // Check for missing parameters
    if (!filename) {
      return res.status(400).json({ error: 'Missing filename parameter' });
    }
    if (!width || !height) {
      return res.status(400).json({ error: 'Missing width or height parameter' });
    }

    // Validate width and height
    const widthStr = width as string;
    const heightStr = height as string;

    const widthNum = Number(widthStr);
    const heightNum = Number(heightStr);

    // 1. Must be numbers
    if (isNaN(widthNum) || isNaN(heightNum)) {
      return res.status(400).json({ error: 'Width and height must be valid numbers' });
    }

    // 2. Must be positive numbers > 0
    if (widthNum <= 0 || heightNum <= 0) {
      return res
        .status(400)
        .json({ error: 'Width and height must be positive numbers greater than zero' });
    }

    // 3. Must contain digits only (to catch cases like 500f, 20a, etc.)
    if (!/^\d+$/.test(widthStr) || !/^\d+$/.test(heightStr)) {
      return res.status(400).json({ error: 'Width and height must contain digits only' });
    }

    // Prevent directory traversal and build paths
    const safeFilename = path.basename(filename as string, '.jpg') + '.jpg';
    const originalPath = path.join(__dirname, '../../images/original', safeFilename);
    const resizedPath = path.join(
      __dirname,
      '../../images/resized',
      `${path.parse(safeFilename).name}-${widthNum}x${heightNum}.jpg`,
    );

    // Check original image if it exists
    if (!fs.existsSync(originalPath)) {
      return res.status(404).json({ error: 'Original image not found' });
    }

    // Serve cached image if it exists
    if (fs.existsSync(resizedPath)) {
      return res.sendFile(resizedPath);
    }

    // Resize and cache
    await resizeImage(originalPath, resizedPath, widthNum, heightNum);
    res.sendFile(resizedPath);
  } catch (err) {
    console.error(err);
    // Generic server error
    res.status(500).json({ error: 'Internal server error' });
  }
};
