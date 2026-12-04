import cors from 'cors';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import analyticsRoutes from './routes/analyticsRoutes.ts';
import authRoutes from './routes/authRoutes.ts';
import summaryRoutes from './routes/summaryRoutes.ts';
import transactionRoutes from './routes/transactionRoutes.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '../frontend/dist');
const PORT = Number(process.env.PORT) || 3010;

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/summary', summaryRoutes);
app.use('/api/analytics', analyticsRoutes);

if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
}

app.listen(PORT, () => {
  console.log(`EduFinancas rodando em http://localhost:${PORT}`);
});
