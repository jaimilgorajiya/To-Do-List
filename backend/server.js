import express from 'express';
import dotenv from 'dotenv';
import taskRoutes from './routes/routes.js';    
import connectDB from './db/db.js';
import cors from 'cors';


dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.use(cors({
  origin : 'http://localhost:5173',
  credentials : true,
}));

app.use('/api', taskRoutes);

connectDB();
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
