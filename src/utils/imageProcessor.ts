import sharp from 'sharp';
import path from 'path';
import fs from 'fs';

export const resizeImage = async (
  inputPath: string,
  outputPath: string,
  width: number,
  height: number,
): Promise<string> => {
  // Ensure output directory exists
  const dir = path.dirname(outputPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  // Resize image using Sharp
  await sharp(inputPath).resize(width, height, { fit: 'inside' }).toFile(outputPath);

  return outputPath;
};
