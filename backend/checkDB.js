require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

async function checkDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');
    
    const admin = await User.findOne({ email: 'admin@moviereview.com' });
    const user = await User.findOne({ email: 'user@moviereview.com' });
    
    console.log('=== ADMIN USER ===');
    console.log('Email:', admin?.email || 'NOT FOUND');
    console.log('Role:', admin?.role || 'UNDEFINED');
    
    console.log('\n=== REGULAR USER ===');
    console.log('Email:', user?.email || 'NOT FOUND');
    console.log('Role:', user?.role || 'UNDEFINED');
    
    if (!admin?.role || !user?.role) {
      console.log('\n❌ PROBLEM: Users do NOT have role field!');
      console.log('Solution: Run the clear script next');
    } else {
      console.log('\n✅ Both users have role field');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

checkDB();
