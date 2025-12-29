import mongoose from 'mongoose';
import User from '../models/User.js';
import Scan from '../models/Scan.js';
import Kiosk from '../models/Kiosk.js';
import Order from '../models/Order.js';
import Device from '../models/Device.js';
import Appointment from '../models/Appointment.js';
import Doctor from '../models/Doctor.js';

/**
 * Initialize database collections with proper indexes
 * This ensures collections are created with optimal indexes for performance
 */
export const initDatabase = async () => {
  try {
    const db = mongoose.connection.db;
    const dbName = db.databaseName;
    
    console.log('\n========================================');
    console.log('Initializing Database:', dbName);
    console.log('========================================\n');

    // Ensure collections exist by creating them if they don't
    const collections = await db.listCollections().toArray();
    const collectionNames = collections.map(c => c.name);

    // Create users collection if it doesn't exist
    if (!collectionNames.includes('users')) {
      await db.createCollection('users');
      console.log('✓ Created "users" collection');
    } else {
      console.log('✓ "users" collection already exists');
    }

    // Create scans collection if it doesn't exist
    if (!collectionNames.includes('scans')) {
      await db.createCollection('scans');
      console.log('✓ Created "scans" collection');
    } else {
      console.log('✓ "scans" collection already exists');
    }

    // Create kiosks collection if it doesn't exist
    if (!collectionNames.includes('kiosks')) {
      await db.createCollection('kiosks');
      console.log('✓ Created "kiosks" collection');
    } else {
      console.log('✓ "kiosks" collection already exists');
    }

    // Create orders collection if it doesn't exist
    if (!collectionNames.includes('orders')) {
      await db.createCollection('orders');
      console.log('✓ Created "orders" collection');
    } else {
      console.log('✓ "orders" collection already exists');
    }

    // Create devices collection if it doesn't exist
    if (!collectionNames.includes('devices')) {
      await db.createCollection('devices');
      console.log('✓ Created "devices" collection');
    } else {
      console.log('✓ "devices" collection already exists');
    }

    // Create appointments collection if it doesn't exist
    if (!collectionNames.includes('appointments')) {
      await db.createCollection('appointments');
      console.log('✓ Created "appointments" collection');
    } else {
      console.log('✓ "appointments" collection already exists');
    }

    // Create doctors collection if it doesn't exist
    if (!collectionNames.includes('doctors')) {
      await db.createCollection('doctors');
      console.log('✓ Created "doctors" collection');
    } else {
      console.log('✓ "doctors" collection already exists');
    }

    console.log('\nCreating indexes...\n');

    // Create indexes for User collection
    try {
      await User.collection.createIndexes([
        { key: { email: 1 }, unique: true, name: 'email_unique' },
        { key: { createdAt: -1 }, name: 'createdAt_desc' },
      ]);
      console.log('✓ User collection indexes created');
    } catch (error) {
      if (error.code !== 85) { // Index already exists
        console.log('⚠ User indexes:', error.message);
      } else {
        console.log('✓ User collection indexes already exist');
      }
    }

    // Create indexes for Scan collection
    try {
      await Scan.collection.createIndexes([
        { key: { userId: 1 }, name: 'userId_idx' },
        { key: { userId: 1, createdAt: -1 }, name: 'userId_createdAt_idx' },
        { key: { isTrial: 1, userId: 1 }, name: 'isTrial_userId_idx' },
        { key: { createdAt: -1 }, name: 'createdAt_desc' },
      ]);
      console.log('✓ Scan collection indexes created');
    } catch (error) {
      if (error.code !== 85) { // Index already exists
        console.log('⚠ Scan indexes:', error.message);
      } else {
        console.log('✓ Scan collection indexes already exist');
      }
    }

    // Create indexes for Kiosk collection
    try {
      await Kiosk.collection.createIndexes([
        { key: { 'address.city': 1, 'address.state': 1 }, name: 'city_state_idx' },
        { key: { 'address.coordinates.latitude': 1, 'address.coordinates.longitude': 1 }, name: 'location_idx' },
        { key: { type: 1, isActive: 1 }, name: 'type_active_idx' },
        { key: { name: 'text', 'address.street': 'text', 'address.city': 'text' }, name: 'search_text_idx' },
      ]);
      console.log('✓ Kiosk collection indexes created');
    } catch (error) {
      if (error.code !== 85) {
        console.log('⚠ Kiosk indexes:', error.message);
      } else {
        console.log('✓ Kiosk collection indexes already exist');
      }
    }

    // Create indexes for Order collection
    try {
      await Order.collection.createIndexes([
        { key: { userId: 1, createdAt: -1 }, name: 'userId_createdAt_idx' },
        { key: { orderNumber: 1 }, name: 'orderNumber_idx', unique: true, sparse: true },
        { key: { status: 1, createdAt: -1 }, name: 'status_createdAt_idx' },
        { key: { 'payment.status': 1 }, name: 'payment_status_idx' },
        { key: { createdAt: -1 }, name: 'createdAt_desc' },
      ]);
      console.log('✓ Order collection indexes created');
    } catch (error) {
      if (error.code !== 85) {
        console.log('⚠ Order indexes:', error.message);
      } else {
        console.log('✓ Order collection indexes already exist');
      }
    }

    // Create indexes for Device collection
    try {
      await Device.collection.createIndexes([
        { key: { userId: 1, status: 1 }, name: 'userId_status_idx' },
        { key: { deviceId: 1 }, name: 'deviceId_idx', unique: true, sparse: true },
        { key: { serialNumber: 1 }, name: 'serialNumber_idx', unique: true, sparse: true },
        { key: { 'warranty.endDate': 1, 'warranty.status': 1 }, name: 'warranty_idx' },
        { key: { lastSync: -1 }, name: 'lastSync_desc' },
      ]);
      console.log('✓ Device collection indexes created');
    } catch (error) {
      if (error.code !== 85) {
        console.log('⚠ Device indexes:', error.message);
      } else {
        console.log('✓ Device collection indexes already exist');
      }
    }

    // Create indexes for Appointment collection
    try {
      await Appointment.collection.createIndexes([
        { key: { userId: 1, scheduledAt: -1 }, name: 'userId_scheduledAt_idx' },
        { key: { kioskId: 1, scheduledAt: 1 }, name: 'kioskId_scheduledAt_idx' },
        { key: { doctorId: 1, scheduledAt: 1 }, name: 'doctorId_scheduledAt_idx' },
        { key: { status: 1, scheduledAt: 1 }, name: 'status_scheduledAt_idx' },
        { key: { scheduledAt: 1 }, name: 'scheduledAt_idx' },
      ]);
      console.log('✓ Appointment collection indexes created');
    } catch (error) {
      if (error.code !== 85) {
        console.log('⚠ Appointment indexes:', error.message);
      } else {
        console.log('✓ Appointment collection indexes already exist');
      }
    }

    console.log('\n========================================');
    console.log('Database initialization complete!');
    console.log('========================================\n');
  } catch (error) {
    console.error('Error initializing database:', error.message);
    // Don't exit - continue with application startup
  }
};

