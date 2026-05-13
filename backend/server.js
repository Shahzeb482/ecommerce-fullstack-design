require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const productRoutes = require('./routes/products');
const authRoutes = require('./routes/authRoutes');
const errorHandler = require('./middleware/errorHandler');
const cookieParser = require('cookie-parser');

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:3000', // Update this based on frontend URL
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());

// Routes
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);

// Health check
app.get('/', (req, res) => {
  res.status(200).json({ status: 'API running' });
});

// Error handling middleware
app.use(errorHandler);

const BASE_PORT = Number.parseInt(process.env.PORT ?? '5000', 10);

const startServer = async () => {
  await connectDB();

  let port = Number.isFinite(BASE_PORT) ? BASE_PORT : 5000;
  let attemptsLeft = 10;
  let server;

  const shutdown = () => {
    if (!server) process.exit(0);
    server.close(() => process.exit(0));
  };
  process.once('SIGINT', shutdown);
  process.once('SIGTERM', shutdown);

  const tryListen = () => {
    server = app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });

    server.on('error', (err) => {
      if (err?.code === 'EADDRINUSE' && attemptsLeft > 0) {
        attemptsLeft -= 1;
        console.warn(`Port ${port} is already in use. Trying ${port + 1}...`);
        port += 1;
        server.close(() => {
          tryListen();
        });
        return;
      }

      console.error('Server failed to start:', err?.message ?? err);
      process.exit(1);
    });
  };

  tryListen();
};

startServer().catch((err) => {
  console.error('Startup failed:', err?.message ?? err);
  process.exit(1);
});
