import express, { Application, Request, Response } from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import teacherRoutes from './routes/teacher.routes';

// --- INITIALIZATION ---
const app: Application = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = 'mongodb://localhost:27017/timetableDB'; // Replace with your MongoDB connection string

// --- MIDDLEWARE ---
// Enable Cross-Origin Resource Sharing for the Angular app
app.use(cors({ origin: 'http://localhost:4200' }));
// Parse incoming JSON requests
app.use(express.json());

// --- DATABASE CONNECTION ---
mongoose.connect(MONGO_URI)
  .then(() => console.log('Successfully connected to MongoDB.'))
  .catch(err => {
    console.error('Database connection error:', err);
    process.exit(1);
  });

// --- API ROUTES ---
app.get('/api', (req: Request, res: Response) => {
  res.status(200).json({ message: 'Welcome to the Timetable Generation API' });
});

// Mount the teacher-related routes
app.use('/api/teachers', teacherRoutes);
// TODO: Add routes for subjects, classes, rooms etc. later

// --- START SERVER ---
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
