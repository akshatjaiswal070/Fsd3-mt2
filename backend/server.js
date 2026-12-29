import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDatabase } from './config/db.js';
import itemRoutes from './routes/item.routes.js';
import dashboardRoutes from './routes/dashboard.routes.js';

const app = express();
// The practice deployment is a public demo, so allow browser clients from any origin.
app.use(cors());
app.use(express.json());
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/items', itemRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use((error, req, res, next) => res.status(500).json({ message: error.message || 'Server error' }));

const port = process.env.PORT || 5000;
if (process.env.NODE_ENV !== 'test') {
  connectDatabase(process.env.MONGO_URI || process.env.MONGODB_URI).then(() => app.listen(port, () => console.log(`API listening on ${port}`))).catch((error) => {
    console.error(error.message); process.exit(1);
  });
}
export default app;
