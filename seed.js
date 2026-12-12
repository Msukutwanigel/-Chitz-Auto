const mongoose = require('mongoose');
require('dotenv').config();
const bcrypt = require('bcryptjs');

const User = require('./models/User');
const Car = require('./models/Car');
const Request = require('./models/Request');

const seed = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URL);
    console.log('✅ Connected');

    // Clear existing (be careful — this deletes everything)
    await User.deleteMany({});
    await Car.deleteMany({});
    await Request.deleteMany({});
    console.log('🧹 Cleared existing data');

    // --- USERS ---
    const adminPass = await bcrypt.hash('Password123', 10);
    const userPass = await bcrypt.hash('Password123', 10);

    const admin = await User.create({
      name: 'Admin',
      email: 'admin@chitzauto.com',
      password: adminPass,
      role: 'admin',
    });
    const customer = await User.create({
      name: 'John Doe',
      email: 'john@test.com',
      password: userPass,
      role: 'user',
    });
    console.log('👤 Users created');
    console.log('   Admin:    admin@chitzauto.com / Password123');
    console.log('   Customer: john@test.com / Password123');

    // --- CARS ---
    const cars = await Car.create([
      {
        make: 'Toyota',
        model: 'Corolla',
        price: 15000,
        imageUrl: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=1000&auto=format&fit=crop',
        isForSale: true,
      },
      {
        make: 'Honda',
        model: 'Vitz',
        price: 3500,
        imageUrl: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=1000&auto=format&fit=crop',
        isForSale: false,
      },
      {
        make: 'Nissan',
        model: 'Navara',
        price: 4500,
        imageUrl: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=1000&auto=format&fit=crop',
        isForSale: true,
      },
      {
        make: 'BMW',
        model: 'X5',
        price: 25000,
        imageUrl: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=1000&auto=format&fit=crop',
        isForSale: true,
      },
      {
        make: 'Mercedes',
        model: 'C-Class',
        price: 22000,
        imageUrl: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=1000&auto=format&fit=crop',
        isForSale: true,
      },
      {
        make: 'Mazda',
        model: 'Demio',
        price: 6000,
        imageUrl: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=1000&auto=format&fit=crop',
        isForSale: false,
      },
    ]);
    console.log(`🚗 ${cars.length} cars created`);

    // --- REQUESTS ---
    const requests = await Request.create([
      {
        carId: cars[0]._id.toString(),
        carName: 'Toyota Corolla',
        userId: customer._id.toString(),
        userName: customer.name,
        action: 'Rent',
        status: 'Pending',
        credentials: {
          idNumber: '63-1234567',
          licenseNumber: 'DL-ABC-1234',
          address: '123 Main St, Harare',
          phone: '+263 77 123 4567',
          date: '2026-12-10',
        },
      },
      {
        carId: cars[1]._id.toString(),
        carName: 'Honda Vitz',
        userId: customer._id.toString(),
        userName: customer.name,
        action: 'Buy',
        status: 'Approved',
        credentials: {
          idNumber: '63-7654321',
          licenseNumber: 'DL-XYZ-9876',
          address: '456 Second Ave, Bulawayo',
          phone: '+263 71 987 6543',
          date: '2026-12-05',
        },
      },
    ]);
    console.log(`📋 ${requests.length} requests created`);

    console.log('\n🎉 Seed complete!');
    console.log('\nLogin credentials:');
    console.log('  Admin:    admin@chitzauto.com / Password123');
    console.log('  Customer: john@test.com / Password123');

    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
};

seed();no