/**
 * Standalone script to initialize the database
 * Run this with: node server/scripts/initDB.js
 */
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { initDatabase } from '../config/initDatabase.js';
import User from '../models/User.js';
import Scan from '../models/Scan.js';

// Load environment variables
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const init = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI, {
      retryWrites: true,
      w: 'majority',
    });
    
    console.log(`Connected to: ${mongoose.connection.host}`);
    console.log(`Database: ${mongoose.connection.name}\n`);

    // Initialize database
    await initDatabase();

    // Verify collections
    const db = mongoose.connection.db;
    const collections = await db.listCollections().toArray();
    
    console.log('\nDatabase Collections:');
    console.log('====================');
    collections.forEach(col => {
      console.log(`- ${col.name}`);
    });

    console.log('\n✓ Database setup complete!');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

init();

