require('dotenv').config();
const express = require('express');
const http = require('http');
const mongoose = require('mongoose');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const routes = require('./routes');
const { initSocket } = require('./socket');

const app = express();

// ----- FIXED CORS (only once, using .env value) -----
app.use(cors({
  origin: process.env.FRONTEND_URL,  // http://localhost:5173
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());
app.use('/api', routes);

const server = http.createServer(app);

// Init socket.io
initSocket(server);

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    server.listen(process.env.PORT, () =>
      console.log(`Server running on port ${process.env.PORT}`)
    );
  })
  .catch(err => console.error(err));
