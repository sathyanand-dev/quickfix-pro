import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Create users
  const user1 = await prisma.user.create({
    data: {
      email: 'john.doe@example.com',
      name: 'John Doe',
      phone: '+1-555-0123',
      avatar: null,
    },
  });

  const user2 = await prisma.user.create({
    data: {
      email: 'jane.smith@example.com', 
      name: 'Jane Smith',
      phone: '+1-555-0124',
      avatar: null,
    },
  });

  console.log('✅ Created users');

  // Create vehicles
  const vehicle1 = await prisma.vehicle.create({
    data: {
      make: 'Toyota',
      model: 'Camry',
      year: 2020,
      licensePlate: 'ABC-123',
      color: 'Silver',
      mileage: 45000,
      vin: '1HGBH41JXMN109186',
      userId: user1.id,
    },
  });

  const vehicle2 = await prisma.vehicle.create({
    data: {
      make: 'Honda',
      model: 'Civic',
      year: 2019,
      licensePlate: 'XYZ-789',
      color: 'Blue',
      mileage: 52000,
      vin: '2HGFC2F59JH123456',
      userId: user1.id,
    },
  });

  const vehicle3 = await prisma.vehicle.create({
    data: {
      make: 'Ford',
      model: 'F-150',
      year: 2021,
      licensePlate: 'DEF-456',
      color: 'Black',
      mileage: 28000,
      vin: '1FTFW1ET5DKE12345',
      userId: user2.id,
    },
  });

  console.log('✅ Created vehicles');

  // Create mechanics
  const mechanic1 = await prisma.mechanic.create({
    data: {
      name: 'John Smith',
      email: 'john.smith@autofix.com',
      phone: '+1-555-1001',
      specialties: 'Engine, Transmission, Electrical',
      experience: 12,
      rating: 4.9,
      verified: true,
      location: 'Downtown Auto Center',
      pricePerHour: 85.00,
      availability: JSON.stringify({
        monday: { start: '08:00', end: '17:00' },
        tuesday: { start: '08:00', end: '17:00' },
        wednesday: { start: '08:00', end: '17:00' },
        thursday: { start: '08:00', end: '17:00' },
        friday: { start: '08:00', end: '17:00' },
        saturday: { start: '09:00', end: '15:00' },
        sunday: { closed: true }
      }),
    },
  });

  const mechanic2 = await prisma.mechanic.create({
    data: {
      name: 'Sarah Johnson',
      email: 'sarah.johnson@autocare.com',
      phone: '+1-555-1002',
      specialties: 'Brakes, Suspension, AC/Heating',
      experience: 8,
      rating: 4.8,
      verified: true,
      location: 'Northside Garage',
      pricePerHour: 75.00,
      availability: JSON.stringify({
        monday: { start: '07:00', end: '16:00' },
        tuesday: { start: '07:00', end: '16:00' },
        wednesday: { start: '07:00', end: '16:00' },
        thursday: { start: '07:00', end: '16:00' },
        friday: { start: '07:00', end: '16:00' },
        saturday: { closed: true },
        sunday: { closed: true }
      }),
    },
  });

  const mechanic3 = await prisma.mechanic.create({
    data: {
      name: 'Mike Davis',
      email: 'mike.davis@expresssauto.com',
      phone: '+1-555-1003',
      specialties: 'Tires, Oil Changes, Inspections',
      experience: 15,
      rating: 4.7,
      verified: true,
      location: 'Express Auto Service',
      pricePerHour: 90.00,
      availability: JSON.stringify({
        monday: { start: '06:00', end: '18:00' },
        tuesday: { start: '06:00', end: '18:00' },
        wednesday: { start: '06:00', end: '18:00' },
        thursday: { start: '06:00', end: '18:00' },
        friday: { start: '06:00', end: '18:00' },
        saturday: { start: '08:00', end: '16:00' },
        sunday: { start: '10:00', end: '14:00' }
      }),
    },
  });

  console.log('✅ Created mechanics');

  // Create services
  const service1 = await prisma.service.create({
    data: {
      name: 'Oil Change & Filter',
      description: 'Complete oil change with new filter and multi-point inspection',
      category: 'Maintenance',
      basePrice: 89.99,
      duration: 45,
      mechanicId: mechanic1.id,
    },
  });

  const service2 = await prisma.service.create({
    data: {
      name: 'Brake Inspection',
      description: 'Comprehensive brake system inspection and assessment',
      category: 'Safety',
      basePrice: 150.00,
      duration: 60,
      mechanicId: mechanic2.id,
    },
  });

  const service3 = await prisma.service.create({
    data: {
      name: 'Tire Rotation',
      description: 'Rotate tires for even wear and extend tire life',
      category: 'Maintenance',
      basePrice: 45.00,
      duration: 30,
      mechanicId: mechanic3.id,
    },
  });

  const service4 = await prisma.service.create({
    data: {
      name: 'Engine Diagnostic',
      description: 'Computer diagnostic scan to identify engine issues',
      category: 'Diagnostic',
      basePrice: 120.00,
      duration: 90,
      mechanicId: mechanic1.id,
    },
  });

  const service5 = await prisma.service.create({
    data: {
      name: 'Transmission Service',
      description: 'Transmission fluid change and filter replacement',
      category: 'Maintenance',
      basePrice: 275.00,
      duration: 120,
      mechanicId: mechanic1.id,
    },
  });

  console.log('✅ Created services');

  // Create bookings
  const booking1 = await prisma.booking.create({
    data: {
      userId: user1.id,
      mechanicId: mechanic1.id,
      vehicleId: vehicle1.id,
      scheduledAt: new Date('2024-01-15T10:00:00Z'),
      status: 'COMPLETED',
      totalCost: 89.99,
      notes: 'Regular maintenance - customer requested synthetic oil',
      location: 'Downtown Auto Center',
    },
  });

  const booking2 = await prisma.booking.create({
    data: {
      userId: user1.id,
      mechanicId: mechanic2.id,
      vehicleId: vehicle1.id,
      scheduledAt: new Date('2024-01-12T14:00:00Z'),
      status: 'IN_PROGRESS',
      totalCost: 150.00,
      notes: 'Customer reported squeaking noise when braking',
      location: 'Northside Garage',
    },
  });

  const booking3 = await prisma.booking.create({
    data: {
      userId: user2.id,
      mechanicId: mechanic3.id,
      vehicleId: vehicle3.id,
      scheduledAt: new Date('2024-01-10T09:00:00Z'),
      status: 'PENDING',
      totalCost: 45.00,
      notes: 'Routine tire rotation',
      location: 'Express Auto Service',
    },
  });

  console.log('✅ Created bookings');

  // Create booking items
  await prisma.bookingItem.create({
    data: {
      bookingId: booking1.id,
      serviceId: service1.id,
      quantity: 1,
      price: 89.99,
    },
  });

  await prisma.bookingItem.create({
    data: {
      bookingId: booking2.id,
      serviceId: service2.id,
      quantity: 1,
      price: 150.00,
    },
  });

  await prisma.bookingItem.create({
    data: {
      bookingId: booking3.id,
      serviceId: service3.id,
      quantity: 1,
      price: 45.00,
    },
  });

  console.log('✅ Created booking items');

  // Create reviews
  await prisma.review.create({
    data: {
      userId: user1.id,
      mechanicId: mechanic1.id,
      bookingId: booking1.id,
      rating: 5,
      comment: 'Excellent service! John was very professional and explained everything clearly. Will definitely return.',
    },
  });

  console.log('✅ Created reviews');

  // Create maintenance records
  await prisma.maintenanceRecord.create({
    data: {
      vehicleId: vehicle1.id,
      serviceType: 'Oil Change',
      description: 'Synthetic oil change with filter replacement',
      cost: 89.99,
      mileage: 45000,
      date: new Date('2024-01-15T10:00:00Z'),
      nextDue: new Date('2024-04-15T10:00:00Z'),
    },
  });

  await prisma.maintenanceRecord.create({
    data: {
      vehicleId: vehicle2.id,
      serviceType: 'Tire Rotation',
      description: 'All four tires rotated for even wear',
      cost: 45.00,
      mileage: 52000,
      date: new Date('2023-12-10T10:00:00Z'),
      nextDue: new Date('2024-06-10T10:00:00Z'),
    },
  });

  await prisma.maintenanceRecord.create({
    data: {
      vehicleId: vehicle3.id,
      serviceType: 'Brake Service',
      description: 'Front brake pads replaced',
      cost: 320.00,
      mileage: 27500,
      date: new Date('2023-11-20T10:00:00Z'),
      nextDue: new Date('2024-11-20T10:00:00Z'),
    },
  });

  console.log('✅ Created maintenance records');

  console.log('🎉 Database seeding completed successfully!');
  console.log(`
📊 Database Summary:
- Users: 2
- Vehicles: 3  
- Mechanics: 3
- Services: 5
- Bookings: 3
- Reviews: 1
- Maintenance Records: 3
  `);
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
