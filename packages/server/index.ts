import dotenv from 'dotenv';
import express from 'express';
import router from './routes';

// Load environment variables from .env file
dotenv.config();

// Create an Express application
const app = express();
// Middleware
// Parse JSON bodies
app.use(express.json());
// Use the imported routes
app.use(router);

// Get the port from environment variables or default to 3000
const port = process.env.PORT || 3000;

// Listen on the specified port
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
