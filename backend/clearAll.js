require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Movie = require('./models/Movie');
const Review = require('./models/Review');

async function clearAll() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');
    
    console.log('🗑️  Deleting ALL users...');
    const userResult = await User.deleteMany({});
    console.log('✅ Deleted', userResult.deletedCount, 'users');
    
    console.log('🗑️  Deleting ALL movies...');
    const movieResult = await Movie.deleteMany({});
    console.log('✅ Deleted', movieResult.deletedCount, 'movies');
    
    console.log('🗑️  Deleting ALL reviews...');
    const reviewResult = await Review.deleteMany({});
    console.log('✅ Deleted', reviewResult.deletedCount, 'reviews');
    
    console.log('\n✅ Database cleared!');
    console.log('Now run: node seedData.js');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

clearAll();
