import express from 'express';
import { config } from './config';
import { uploadRouter } from './routes/upload.routes';

const app = express();
app.use(express.json());

app.use('/upload', uploadRouter);
app.get('/health', (_req, res) => res.status(200).json({ ok: true }));

app.listen(config.port, () => {
  console.log(`r2-presigned-uploads listening on http://localhost:${config.port}`);
});
