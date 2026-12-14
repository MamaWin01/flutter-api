import express from 'express'
import bodyParser from 'body-parser'
import cors from 'cors'
import mongoose from 'mongoose'

// Routes
import userRoutes from './routes/userRoutes.js'
import expenseTrackerRoutes from './routes/expensetrackerRoutes.js'
import karyawanRoutes from './routes/karyawanRoutes.js'
import jabatanRoutes from './routes/jabatanRoutes.js'
import kehadiranRoutes from './routes/kehadiranRoutes.js'
import gajiRoutes from './routes/gajiRoutes.js'

// setup process.env
import dotenv from 'dotenv'
dotenv.config();

const app = express();
const port = process.env.PORT;

mongoose
  .connect(process.env.DB, { serverSelectionTimeoutMS: 8000 })
  .then(() => console.log('Database connected successfully'))
  .catch((err) => {
    console.log('DB connect error:', err.message);
    err.reason?.servers?.forEach((s, name) => console.log(name, s.error?.message));
});

mongoose.Promise = global.Promise;

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  next();
});

app.use(bodyParser.json({limit: "200mb"}));
app.use(cors())

app.use('/', userRoutes);
app.use('/', expenseTrackerRoutes);
app.use('/', karyawanRoutes);
app.use('/', jabatanRoutes);
app.use('/', kehadiranRoutes);
app.use('/', gajiRoutes);

app.listen(port, () => {
  console.log(`Server running on port http://127.0.0.1:${port}`);
});