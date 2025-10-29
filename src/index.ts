import express from 'express';
import imageRoutes from './routes/imageRoutes';

const app = express();
const PORT = 3000;

app.use('/images', imageRoutes);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
