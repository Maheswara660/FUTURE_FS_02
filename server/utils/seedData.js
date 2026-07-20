const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const User = require('../models/User');
const Lead = require('../models/Lead');
const { initialLeads, getDefaultAdmin, writeStore } = require('./storage');

dotenv.config({ path: path.join(__dirname, '../.env') });

const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI;

    if (mongoUri && mongoUri.trim() !== '') {
      await mongoose.connect(mongoUri);
      console.log('🌱 Connected to MongoDB Atlas for Seeding...');

      await User.deleteMany();
      await Lead.deleteMany();

      const adminUser = await User.create(getDefaultAdmin());
      console.log(`👤 Seeded Admin User: ${adminUser.email}`);

      const leadsToSeed = initialLeads.map(l => ({
        ...l,
        createdBy: adminUser._id
      }));

      await Lead.insertMany(leadsToSeed);
      console.log(`📊 Seeded ${leadsToSeed.length} sample leads successfully.`);

      await mongoose.disconnect();
      console.log('✅ Database Seeding Completed!');
    } else {
      console.log('ℹ️  No MONGODB_URI found. Seeding Local JSON DataStore...');
      const adminUser = getDefaultAdmin();
      writeStore({
        users: [adminUser],
        leads: initialLeads
      });
      console.log(`✅ Local DataStore Seeded with Admin (${adminUser.email}) and ${initialLeads.length} leads.`);
    }
  } catch (error) {
    console.error('❌ Seeding Error:', error);
    process.exit(1);
  }
};

if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
