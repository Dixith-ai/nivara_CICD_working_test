/**
 * Seed script to populate all collections with sample data
 */
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '..', '.env') });

// Import all models
import User from '../models/User.js';
import Scan from '../models/Scan.js';
import Kiosk from '../models/Kiosk.js';
import Order from '../models/Order.js';
import Device from '../models/Device.js';
import Appointment from '../models/Appointment.js';
import Doctor from '../models/Doctor.js';

async function seedData() {
  try {
    console.log('\n=== Seeding Database with Sample Data ===\n');
    
    // Connect to MongoDB
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI, {
      retryWrites: true,
      w: 'majority',
    });
    console.log('✓ Connected to MongoDB\n');

    // Clear existing data (optional - comment out if you want to keep existing data)
    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Scan.deleteMany({});
    await Kiosk.deleteMany({});
    await Order.deleteMany({});
    await Device.deleteMany({});
    await Appointment.deleteMany({});
    await Doctor.deleteMany({});
    console.log('✓ Cleared existing data\n');

    // Hash password for users
    const hashedPassword = await bcrypt.hash('password123', 10);

    // 1. Create Users
    console.log('1. Creating Users...');
    const users = await User.insertMany([
      {
        name: 'John Doe',
        email: 'john.doe@example.com',
        password: hashedPassword,
        phone: '+1-555-0101',
        gender: 'male',
        age: 35,
        newsletterSubscription: true
      },
      {
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        password: hashedPassword,
        phone: '+1-555-0102',
        gender: 'female',
        age: 28,
        newsletterSubscription: true
      },
      {
        name: 'Michael Johnson',
        email: 'michael.j@example.com',
        password: hashedPassword,
        phone: '+1-555-0103',
        gender: 'male',
        age: 42,
        newsletterSubscription: false
      },
      {
        name: 'Sarah Williams',
        email: 'sarah.w@example.com',
        password: hashedPassword,
        phone: '+1-555-0104',
        gender: 'female',
        age: 31,
        newsletterSubscription: true
      },
      {
        name: 'David Brown',
        email: 'david.brown@example.com',
        password: hashedPassword,
        phone: '+1-555-0105',
        gender: 'male',
        age: 29,
        newsletterSubscription: false
      },
      {
        name: 'Emily Davis',
        email: 'emily.davis@example.com',
        password: hashedPassword,
        phone: '+1-555-0106',
        gender: 'female',
        age: 26,
        newsletterSubscription: true
      },
      {
        name: 'Robert Miller',
        email: 'robert.m@example.com',
        password: hashedPassword,
        phone: '+1-555-0107',
        gender: 'male',
        age: 38,
        newsletterSubscription: true
      },
      {
        name: 'Lisa Anderson',
        email: 'lisa.a@example.com',
        password: hashedPassword,
        phone: '+1-555-0108',
        gender: 'female',
        age: 33,
        newsletterSubscription: false
      }
    ]);
    console.log(`✓ Created ${users.length} users\n`);

    // 2. Create Kiosks
    console.log('2. Creating Kiosks...');
    const kiosks = await Kiosk.insertMany([
      {
        name: 'Central City Hospital',
        type: 'Government Hospital',
        address: {
          street: '123 Medical Plaza',
          city: 'Downtown',
          state: 'CA',
          zipCode: '90001',
          country: 'USA',
          coordinates: { latitude: 34.0522, longitude: -118.2437 }
        },
        contact: {
          phone: '+1-555-2001',
          email: 'info@centralcityhospital.com',
          website: 'https://centralcityhospital.com'
        },
        hours: {
          monday: { open: '08:00', close: '18:00', closed: false },
          tuesday: { open: '08:00', close: '18:00', closed: false },
          wednesday: { open: '08:00', close: '18:00', closed: false },
          thursday: { open: '08:00', close: '18:00', closed: false },
          friday: { open: '08:00', close: '18:00', closed: false },
          saturday: { open: '09:00', close: '14:00', closed: false },
          sunday: { open: '09:00', close: '14:00', closed: false }
        },
        services: ['Skin Analysis', 'Dermatology Consultation', 'General Health Check'],
        isActive: true,
        description: 'Full-service hospital with advanced dermatology department'
      },
      {
        name: 'Sunrise Medical Center',
        type: 'Private Hospital',
        address: {
          street: '456 Health Avenue',
          city: 'Westside',
          state: 'CA',
          zipCode: '90002',
          country: 'USA',
          coordinates: { latitude: 34.0530, longitude: -118.2450 }
        },
        contact: {
          phone: '+1-555-2002',
          email: 'contact@sunrisemedical.com',
          website: 'https://sunrisemedical.com'
        },
        hours: {
          monday: { open: '07:00', close: '21:00', closed: false },
          tuesday: { open: '07:00', close: '21:00', closed: false },
          wednesday: { open: '07:00', close: '21:00', closed: false },
          thursday: { open: '07:00', close: '21:00', closed: false },
          friday: { open: '07:00', close: '21:00', closed: false },
          saturday: { open: '07:00', close: '21:00', closed: false },
          sunday: { open: '07:00', close: '21:00', closed: false }
        },
        services: ['Skin Analysis', 'Cosmetic Dermatology', 'Laser Treatment'],
        isActive: true,
        description: 'Modern private medical facility with state-of-the-art equipment'
      },
      {
        name: 'SkinCare Dermatology Clinic',
        type: 'Dermatology Clinic',
        address: {
          street: '789 Wellness Street',
          city: 'Eastside',
          state: 'CA',
          zipCode: '90003',
          country: 'USA',
          coordinates: { latitude: 34.0489, longitude: -118.2420 }
        },
        contact: {
          phone: '+1-555-2003',
          email: 'appointments@skincareclinic.com',
          website: 'https://skincareclinic.com'
        },
        hours: {
          monday: { open: '09:00', close: '17:00', closed: false },
          tuesday: { open: '09:00', close: '17:00', closed: false },
          wednesday: { open: '09:00', close: '17:00', closed: false },
          thursday: { open: '09:00', close: '17:00', closed: false },
          friday: { open: '09:00', close: '17:00', closed: false },
          saturday: { closed: true },
          sunday: { closed: true }
        },
        services: ['Skin Analysis', 'Acne Treatment', 'Mole Removal', 'Skin Cancer Screening'],
        isActive: true,
        description: 'Specialized dermatology clinic focusing on skin health'
      },
      {
        name: 'Community Health Hub',
        type: 'Community Center',
        address: {
          street: '321 Community Lane',
          city: 'Northside',
          state: 'CA',
          zipCode: '90004',
          country: 'USA',
          coordinates: { latitude: 34.0550, longitude: -118.2400 }
        },
        contact: {
          phone: '+1-555-2004',
          email: 'info@communityhealthhub.org',
          website: 'https://communityhealthhub.org'
        },
        hours: {
          monday: { closed: true },
          tuesday: { open: '10:00', close: '18:00', closed: false },
          wednesday: { open: '10:00', close: '18:00', closed: false },
          thursday: { open: '10:00', close: '18:00', closed: false },
          friday: { open: '10:00', close: '18:00', closed: false },
          saturday: { open: '10:00', close: '18:00', closed: false },
          sunday: { closed: true }
        },
        services: ['Basic Skin Analysis', 'Health Education', 'Community Screening'],
        isActive: true,
        description: 'Community-focused health center providing accessible care'
      },
      {
        name: 'Metro Dermatology Center',
        type: 'Dermatology Clinic',
        address: {
          street: '555 Medical Boulevard',
          city: 'Downtown',
          state: 'CA',
          zipCode: '90005',
          country: 'USA',
          coordinates: { latitude: 34.0500, longitude: -118.2440 }
        },
        contact: {
          phone: '+1-555-2005',
          email: 'info@metroderm.com',
          website: 'https://metroderm.com'
        },
        hours: {
          monday: { open: '08:00', close: '17:00', closed: false },
          tuesday: { open: '08:00', close: '17:00', closed: false },
          wednesday: { open: '08:00', close: '17:00', closed: false },
          thursday: { open: '08:00', close: '17:00', closed: false },
          friday: { open: '08:00', close: '17:00', closed: false },
          saturday: { open: '09:00', close: '13:00', closed: false },
          sunday: { closed: true }
        },
        services: ['Skin Analysis', 'Dermatology Consultation', 'Biopsy Services'],
        isActive: true,
        description: 'Comprehensive dermatology services in the heart of the city'
      }
    ]);
    console.log(`✓ Created ${kiosks.length} kiosks\n`);

    // 2.5. Create Doctors
    console.log('2.5. Creating Doctors...');
    const doctors = await Doctor.insertMany([
      {
        name: 'Dr. Sarah Chen',
        email: 'sarah.chen@dermclinic.com',
        phone: '+1-555-3001',
        specialization: 'Dermatology',
        qualifications: [
          { degree: 'MD', institution: 'Harvard Medical School', year: 2010 },
          { degree: 'Board Certified Dermatologist', institution: 'American Board of Dermatology', year: 2012 }
        ],
        experience: 12,
        bio: 'Board-certified dermatologist with over 12 years of experience in general and cosmetic dermatology.',
        languages: ['English', 'Mandarin'],
        consultationFee: 250,
        availability: {
          monday: { available: true, startTime: '09:00', endTime: '17:00' },
          tuesday: { available: true, startTime: '09:00', endTime: '17:00' },
          wednesday: { available: true, startTime: '09:00', endTime: '17:00' },
          thursday: { available: true, startTime: '09:00', endTime: '17:00' },
          friday: { available: true, startTime: '09:00', endTime: '15:00' },
          saturday: { available: false, startTime: '', endTime: '' },
          sunday: { available: false, startTime: '', endTime: '' }
        },
        location: {
          clinic: 'SkinCare Dermatology Clinic',
          address: {
            street: '789 Wellness Street',
            city: 'Eastside',
            state: 'CA',
            zipCode: '90003',
            country: 'USA'
          },
          coordinates: { latitude: 34.0489, longitude: -118.2420 }
        },
        rating: { average: 4.8, count: 127 },
        isActive: true,
        verified: true
      },
      {
        name: 'Dr. Michael Rodriguez',
        email: 'michael.r@dermclinic.com',
        phone: '+1-555-3002',
        specialization: 'General Dermatology',
        qualifications: [
          { degree: 'MD', institution: 'Johns Hopkins University', year: 2008 },
          { degree: 'Board Certified Dermatologist', institution: 'American Board of Dermatology', year: 2010 }
        ],
        experience: 15,
        bio: 'Experienced dermatologist specializing in skin cancer detection and treatment.',
        languages: ['English', 'Spanish'],
        consultationFee: 275,
        availability: {
          monday: { available: true, startTime: '08:00', endTime: '16:00' },
          tuesday: { available: true, startTime: '08:00', endTime: '16:00' },
          wednesday: { available: true, startTime: '08:00', endTime: '16:00' },
          thursday: { available: true, startTime: '08:00', endTime: '16:00' },
          friday: { available: true, startTime: '08:00', endTime: '14:00' },
          saturday: { available: false, startTime: '', endTime: '' },
          sunday: { available: false, startTime: '', endTime: '' }
        },
        location: {
          clinic: 'Metro Dermatology Center',
          address: {
            street: '555 Medical Boulevard',
            city: 'Downtown',
            state: 'CA',
            zipCode: '90005',
            country: 'USA'
          },
          coordinates: { latitude: 34.0500, longitude: -118.2440 }
        },
        rating: { average: 4.9, count: 203 },
        isActive: true,
        verified: true
      },
      {
        name: 'Dr. Emily Watson',
        email: 'emily.w@dermclinic.com',
        phone: '+1-555-3003',
        specialization: 'Cosmetic Dermatology',
        qualifications: [
          { degree: 'MD', institution: 'Stanford University', year: 2012 },
          { degree: 'Board Certified Dermatologist', institution: 'American Board of Dermatology', year: 2014 }
        ],
        experience: 10,
        bio: 'Specialist in cosmetic dermatology and anti-aging treatments.',
        languages: ['English'],
        consultationFee: 300,
        availability: {
          monday: { available: true, startTime: '10:00', endTime: '18:00' },
          tuesday: { available: true, startTime: '10:00', endTime: '18:00' },
          wednesday: { available: true, startTime: '10:00', endTime: '18:00' },
          thursday: { available: true, startTime: '10:00', endTime: '18:00' },
          friday: { available: true, startTime: '10:00', endTime: '16:00' },
          saturday: { available: true, startTime: '09:00', endTime: '13:00' },
          sunday: { available: false, startTime: '', endTime: '' }
        },
        location: {
          clinic: 'Sunrise Medical Center',
          address: {
            street: '456 Health Avenue',
            city: 'Westside',
            state: 'CA',
            zipCode: '90002',
            country: 'USA'
          },
          coordinates: { latitude: 34.0530, longitude: -118.2450 }
        },
        rating: { average: 4.7, count: 89 },
        isActive: true,
        verified: true
      },
      {
        name: 'Dr. James Park',
        email: 'james.p@dermclinic.com',
        phone: '+1-555-3004',
        specialization: 'Pediatric Dermatology',
        qualifications: [
          { degree: 'MD', institution: 'UCLA Medical School', year: 2011 },
          { degree: 'Board Certified Dermatologist', institution: 'American Board of Dermatology', year: 2013 }
        ],
        experience: 11,
        bio: 'Pediatric dermatologist with expertise in childhood skin conditions.',
        languages: ['English', 'Korean'],
        consultationFee: 225,
        availability: {
          monday: { available: true, startTime: '09:00', endTime: '17:00' },
          tuesday: { available: true, startTime: '09:00', endTime: '17:00' },
          wednesday: { available: true, startTime: '09:00', endTime: '17:00' },
          thursday: { available: true, startTime: '09:00', endTime: '17:00' },
          friday: { available: true, startTime: '09:00', endTime: '15:00' },
          saturday: { available: true, startTime: '09:00', endTime: '13:00' },
          sunday: { available: false, startTime: '', endTime: '' }
        },
        location: {
          clinic: 'Central City Hospital',
          address: {
            street: '123 Medical Plaza',
            city: 'Downtown',
            state: 'CA',
            zipCode: '90001',
            country: 'USA'
          },
          coordinates: { latitude: 34.0522, longitude: -118.2437 }
        },
        rating: { average: 4.9, count: 156 },
        isActive: true,
        verified: true
      },
      {
        name: 'Dr. Lisa Thompson',
        email: 'lisa.t@dermclinic.com',
        phone: '+1-555-3005',
        specialization: 'Dermatopathology',
        qualifications: [
          { degree: 'MD', institution: 'Yale Medical School', year: 2009 },
          { degree: 'Board Certified Dermatologist', institution: 'American Board of Dermatology', year: 2011 }
        ],
        experience: 14,
        bio: 'Expert in dermatopathology and skin cancer diagnosis.',
        languages: ['English'],
        consultationFee: 280,
        availability: {
          monday: { available: true, startTime: '08:00', endTime: '16:00' },
          tuesday: { available: true, startTime: '08:00', endTime: '16:00' },
          wednesday: { available: true, startTime: '08:00', endTime: '16:00' },
          thursday: { available: true, startTime: '08:00', endTime: '16:00' },
          friday: { available: true, startTime: '08:00', endTime: '14:00' },
          saturday: { available: false, startTime: '', endTime: '' },
          sunday: { available: false, startTime: '', endTime: '' }
        },
        location: {
          clinic: 'Metro Dermatology Center',
          address: {
            street: '555 Medical Boulevard',
            city: 'Downtown',
            state: 'CA',
            zipCode: '90005',
            country: 'USA'
          },
          coordinates: { latitude: 34.0500, longitude: -118.2440 }
        },
        rating: { average: 4.8, count: 94 },
        isActive: true,
        verified: true
      }
    ]);
    console.log(`✓ Created ${doctors.length} doctors\n`);

    // 3. Create Devices
    console.log('3. Creating Devices...');
    const devices = await Device.insertMany([
      {
        userId: users[0]._id,
        deviceId: 'NIVARA-PRO-001',
        deviceType: 'NIVARA Pro',
        serialNumber: 'SN2024001',
        activationDate: new Date('2024-01-15'),
        warranty: {
          startDate: new Date('2024-01-15'),
          endDate: new Date('2025-01-15'),
          status: 'active'
        },
        status: 'active',
        lastSync: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        firmwareVersion: '2.1.0',
        metadata: {
          purchaseDate: new Date('2024-01-10'),
          notes: 'Primary device'
        }
      },
      {
        userId: users[1]._id,
        deviceId: 'NIVARA-PRO-002',
        deviceType: 'NIVARA Pro',
        serialNumber: 'SN2024002',
        activationDate: new Date('2024-02-20'),
        warranty: {
          startDate: new Date('2024-02-20'),
          endDate: new Date('2025-02-20'),
          status: 'active'
        },
        status: 'active',
        lastSync: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
        firmwareVersion: '2.1.0',
        metadata: {
          purchaseDate: new Date('2024-02-15'),
          notes: 'Gift purchase'
        }
      },
      {
        userId: users[2]._id,
        deviceId: 'NIVARA-BASIC-001',
        deviceType: 'NIVARA Basic',
        serialNumber: 'SN2024003',
        activationDate: new Date('2024-03-10'),
        warranty: {
          startDate: new Date('2024-03-10'),
          endDate: new Date('2025-03-10'),
          status: 'active'
        },
        status: 'active',
        lastSync: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
        firmwareVersion: '1.8.5',
        metadata: {
          purchaseDate: new Date('2024-03-05'),
          notes: 'First device'
        }
      },
      {
        userId: users[3]._id,
        deviceId: 'NIVARA-PLUS-001',
        deviceType: 'NIVARA Plus',
        serialNumber: 'SN2024004',
        activationDate: new Date('2024-04-05'),
        warranty: {
          startDate: new Date('2024-04-05'),
          endDate: new Date('2025-04-05'),
          status: 'active'
        },
        status: 'active',
        lastSync: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
        firmwareVersion: '2.0.0',
        metadata: {
          purchaseDate: new Date('2024-04-01'),
          notes: 'Upgrade purchase'
        }
      },
      {
        userId: users[4]._id,
        deviceId: 'NIVARA-PRO-003',
        deviceType: 'NIVARA Pro',
        serialNumber: 'SN2024005',
        activationDate: new Date('2024-05-12'),
        warranty: {
          startDate: new Date('2024-05-12'),
          endDate: new Date('2025-05-12'),
          status: 'active'
        },
        status: 'active',
        lastSync: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
        firmwareVersion: '2.1.0',
        metadata: {
          purchaseDate: new Date('2024-05-08'),
          notes: 'Professional use'
        }
      }
    ]);
    console.log(`✓ Created ${devices.length} devices\n`);

    // 4. Create Orders
    console.log('4. Creating Orders...');
    const orders = await Order.insertMany([
      {
        userId: users[0]._id,
        orderNumber: 'NIV-20240115001',
        items: [{
          productId: 'prod-nivara-pro',
          productName: 'NIVARA Pro',
          quantity: 1,
          price: 299.99,
          image: '/products/nivara-pro.png'
        }],
        subtotal: 299.99,
        tax: 24.00,
        shipping: 15.00,
        total: 338.99,
        shippingAddress: {
          fullName: 'John Doe',
          street: '123 Main Street',
          city: 'Los Angeles',
          state: 'CA',
          zipCode: '90001',
          country: 'USA',
          phone: '+1-555-0101'
        },
        billingAddress: {
          fullName: 'John Doe',
          street: '123 Main Street',
          city: 'Los Angeles',
          state: 'CA',
          zipCode: '90001',
          country: 'USA'
        },
        payment: {
          method: 'card',
          status: 'completed',
          transactionId: 'TXN-20240115001',
          paidAt: new Date('2024-01-10')
        },
        status: 'delivered',
        trackingNumber: 'TRACK123456789',
        shippedAt: new Date('2024-01-12'),
        deliveredAt: new Date('2024-01-14'),
        createdAt: new Date('2024-01-10')
      },
      {
        userId: users[1]._id,
        orderNumber: 'NIV-20240220001',
        items: [{
          productId: 'prod-nivara-pro',
          productName: 'NIVARA Pro',
          quantity: 1,
          price: 299.99,
          image: '/products/nivara-pro.png'
        }],
        subtotal: 299.99,
        tax: 24.00,
        shipping: 15.00,
        total: 338.99,
        shippingAddress: {
          fullName: 'Jane Smith',
          street: '456 Oak Avenue',
          city: 'Los Angeles',
          state: 'CA',
          zipCode: '90002',
          country: 'USA',
          phone: '+1-555-0102'
        },
        billingAddress: {
          fullName: 'Jane Smith',
          street: '456 Oak Avenue',
          city: 'Los Angeles',
          state: 'CA',
          zipCode: '90002',
          country: 'USA'
        },
        payment: {
          method: 'paypal',
          status: 'completed',
          transactionId: 'PP-20240220001',
          paidAt: new Date('2024-02-15')
        },
        status: 'delivered',
        trackingNumber: 'TRACK987654321',
        shippedAt: new Date('2024-02-17'),
        deliveredAt: new Date('2024-02-19'),
        createdAt: new Date('2024-02-15')
      },
      {
        userId: users[2]._id,
        orderNumber: 'NIV-20240310001',
        items: [{
          productId: 'prod-nivara-basic',
          productName: 'NIVARA Basic',
          quantity: 1,
          price: 199.99,
          image: '/products/nivara-basic.png'
        }],
        subtotal: 199.99,
        tax: 16.00,
        shipping: 12.00,
        total: 227.99,
        shippingAddress: {
          fullName: 'Michael Johnson',
          street: '789 Pine Road',
          city: 'Los Angeles',
          state: 'CA',
          zipCode: '90003',
          country: 'USA',
          phone: '+1-555-0103'
        },
        billingAddress: {
          fullName: 'Michael Johnson',
          street: '789 Pine Road',
          city: 'Los Angeles',
          state: 'CA',
          zipCode: '90003',
          country: 'USA'
        },
        payment: {
          method: 'card',
          status: 'completed',
          transactionId: 'TXN-20240310001',
          paidAt: new Date('2024-03-05')
        },
        status: 'delivered',
        trackingNumber: 'TRACK456789123',
        shippedAt: new Date('2024-03-07'),
        deliveredAt: new Date('2024-03-09'),
        createdAt: new Date('2024-03-05')
      },
      {
        userId: users[3]._id,
        orderNumber: 'NIV-20240405001',
        items: [{
          productId: 'prod-nivara-plus',
          productName: 'NIVARA Plus',
          quantity: 1,
          price: 249.99,
          image: '/products/nivara-plus.png'
        }],
        subtotal: 249.99,
        tax: 20.00,
        shipping: 15.00,
        total: 284.99,
        shippingAddress: {
          fullName: 'Sarah Williams',
          street: '321 Elm Street',
          city: 'Los Angeles',
          state: 'CA',
          zipCode: '90004',
          country: 'USA',
          phone: '+1-555-0104'
        },
        billingAddress: {
          fullName: 'Sarah Williams',
          street: '321 Elm Street',
          city: 'Los Angeles',
          state: 'CA',
          zipCode: '90004',
          country: 'USA'
        },
        payment: {
          method: 'apple_pay',
          status: 'completed',
          transactionId: 'AP-20240405001',
          paidAt: new Date('2024-04-01')
        },
        status: 'delivered',
        trackingNumber: 'TRACK789123456',
        shippedAt: new Date('2024-04-02'),
        deliveredAt: new Date('2024-04-04'),
        createdAt: new Date('2024-04-01')
      },
      {
        userId: users[4]._id,
        orderNumber: 'NIV-20240512001',
        items: [{
          productId: 'prod-nivara-pro',
          productName: 'NIVARA Pro',
          quantity: 1,
          price: 299.99,
          image: '/products/nivara-pro.png'
        }],
        subtotal: 299.99,
        tax: 24.00,
        shipping: 15.00,
        total: 338.99,
        shippingAddress: {
          fullName: 'David Brown',
          street: '654 Maple Drive',
          city: 'Los Angeles',
          state: 'CA',
          zipCode: '90005',
          country: 'USA',
          phone: '+1-555-0105'
        },
        billingAddress: {
          fullName: 'David Brown',
          street: '654 Maple Drive',
          city: 'Los Angeles',
          state: 'CA',
          zipCode: '90005',
          country: 'USA'
        },
        payment: {
          method: 'card',
          status: 'completed',
          transactionId: 'TXN-20240512001',
          paidAt: new Date('2024-05-08')
        },
        status: 'delivered',
        trackingNumber: 'TRACK321654987',
        shippedAt: new Date('2024-05-09'),
        deliveredAt: new Date('2024-05-11'),
        createdAt: new Date('2024-05-08')
      },
      {
        userId: users[5]._id,
        orderNumber: 'NIV-20240601001',
        items: [{
          productId: 'prod-nivara-basic',
          productName: 'NIVARA Basic',
          quantity: 1,
          price: 199.99,
          image: '/products/nivara-basic.png'
        }],
        subtotal: 199.99,
        tax: 16.00,
        shipping: 12.00,
        total: 227.99,
        shippingAddress: {
          fullName: 'Emily Davis',
          street: '987 Cedar Lane',
          city: 'Los Angeles',
          state: 'CA',
          zipCode: '90006',
          country: 'USA',
          phone: '+1-555-0106'
        },
        billingAddress: {
          fullName: 'Emily Davis',
          street: '987 Cedar Lane',
          city: 'Los Angeles',
          state: 'CA',
          zipCode: '90006',
          country: 'USA'
        },
        payment: {
          method: 'card',
          status: 'pending',
          transactionId: null,
          paidAt: null
        },
        status: 'processing',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) // 2 days ago
      }
    ]);
    console.log(`✓ Created ${orders.length} orders\n`);

    // 5. Create Scans
    console.log('5. Creating Scans...');
    const scanConditions = [
      { condition: 'Normal Skin', confidence: 0.85 },
      { condition: 'Mild Acne', confidence: 0.72 },
      { condition: 'Eczema', confidence: 0.68 },
      { condition: 'Psoriasis', confidence: 0.65 },
      { condition: 'Benign Mole', confidence: 0.78 },
      { condition: 'Dry Skin', confidence: 0.70 },
      { condition: 'Sun Damage', confidence: 0.63 }
    ];

    const scans = [];
    for (let i = 0; i < users.length; i++) {
      const user = users[i];
      const numScans = Math.floor(Math.random() * 5) + 2; // 2-6 scans per user
      
      for (let j = 0; j < numScans; j++) {
        const condition = scanConditions[Math.floor(Math.random() * scanConditions.length)];
        const isTrial = j === 0 && i < 3; // First scan for first 3 users is trial
        
        scans.push({
          userId: user._id,
          imagePath: `/uploads/scan_${user._id}_${j}.jpg`,
          imageOriginalName: `skin_scan_${j + 1}.jpg`,
          analysisResult: {
            predictions: [
              condition,
              ...scanConditions
                .filter(c => c.condition !== condition.condition)
                .slice(0, 2)
                .map(c => ({ ...c, confidence: c.confidence * (0.7 + Math.random() * 0.3) }))
            ].sort((a, b) => b.confidence - a.confidence),
            recommendations: [
              condition.condition.includes('Normal') 
                ? 'Your skin appears healthy. Continue with your current skincare routine.'
                : `Consider consulting with a dermatologist about ${condition.condition}.`,
              'Maintain regular hydration and sun protection.',
              'Monitor any changes and schedule regular check-ups.'
            ],
            severity: condition.confidence > 0.75 ? 'low' : condition.confidence > 0.6 ? 'medium' : 'high',
            timestamp: new Date(Date.now() - (numScans - j) * 7 * 24 * 60 * 60 * 1000) // Spread over weeks
          },
          isTrial: isTrial,
          createdAt: new Date(Date.now() - (numScans - j) * 7 * 24 * 60 * 60 * 1000)
        });
      }
    }
    const insertedScans = await Scan.insertMany(scans);
    console.log(`✓ Created ${insertedScans.length} scans\n`);

    // 6. Create Appointments
    console.log('6. Creating Appointments...');
    const appointments = await Appointment.insertMany([
      {
        userId: users[0]._id,
        type: 'dermatologist',
        doctorId: doctors[0]._id,
        scheduledAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        duration: 30,
        status: 'confirmed',
        reason: 'Follow-up skin analysis',
        scanId: insertedScans[0]._id,
        reminders: [{
          sentAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
          type: 'email'
        }]
      },
      {
        userId: users[0]._id,
        type: 'kiosk',
        kioskId: kiosks[0]._id,
        scheduledAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
        duration: 30,
        status: 'scheduled',
        reason: 'Routine check-up',
        reminders: []
      },
      {
        userId: users[1]._id,
        type: 'consultation',
        doctorId: doctors[1]._id,
        scheduledAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
        duration: 45,
        status: 'scheduled',
        reason: 'Initial consultation',
        reminders: []
      },
      {
        userId: users[2]._id,
        type: 'kiosk',
        kioskId: kiosks[2]._id,
        scheduledAt: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
        duration: 60,
        status: 'confirmed',
        reason: 'Skin condition evaluation',
        scanId: insertedScans[5]._id,
        reminders: [{
          sentAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
          type: 'email'
        }, {
          sentAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
          type: 'sms'
        }]
      },
      {
        userId: users[3]._id,
        type: 'kiosk',
        kioskId: kiosks[3]._id,
        scheduledAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
        duration: 30,
        status: 'scheduled',
        reason: 'Routine check-up',
        reminders: []
      },
      {
        userId: users[4]._id,
        type: 'kiosk',
        kioskId: kiosks[4]._id,
        scheduledAt: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000), // 21 days from now
        duration: 45,
        status: 'scheduled',
        reason: 'Treatment consultation',
        scanId: insertedScans[10]._id,
        reminders: []
      },
      {
        userId: users[0]._id,
        type: 'kiosk',
        kioskId: kiosks[1]._id,
        scheduledAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
        duration: 30,
        status: 'completed',
        reason: 'Previous appointment',
        scanId: insertedScans[1]._id,
        reminders: []
      }
    ]);
    console.log(`✓ Created ${appointments.length} appointments\n`);

    // Summary
    console.log('=== Seeding Complete ===\n');
    console.log('Summary:');
    console.log(`  Users: ${users.length}`);
    console.log(`  Kiosks: ${kiosks.length}`);
    console.log(`  Doctors: ${doctors.length}`);
    console.log(`  Devices: ${devices.length}`);
    console.log(`  Orders: ${orders.length}`);
    console.log(`  Scans: ${insertedScans.length}`);
    console.log(`  Appointments: ${appointments.length}\n`);
    console.log('✓ Database seeded successfully!\n');

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('\n✗ Seeding failed:', error.message);
    console.error(error);
    await mongoose.disconnect();
    process.exit(1);
  }
}

seedData();

