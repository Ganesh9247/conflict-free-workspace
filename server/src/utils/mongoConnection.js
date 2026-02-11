const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const MONGO_URL =
  process.env.MONGO_URL ||
  'mongodb://localhost:27017/conflict_workspace';

async function connectMongo() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log('Mongo connected:', MONGO_URL);
  } catch (err) {
    console.error('Mongo connection error:', err.message);
    process.exit(1);
  }
}

module.exports = { connectMongo };
