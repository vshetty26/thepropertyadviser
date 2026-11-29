import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create properties
  const properties = [
    {
      slug: 'geecee-emerald-kamothe',
      title: 'GeeCee Emerald',
      description: 'Modern 1 & 2 BHK apartments in the heart of Kamothe with premium amenities.',
      area: 'Kamothe',
      propertyType: 'NEW_PROJECT',
      status: 'READY',
      possessionYear: 2024,
      mahaReraNumber: 'P51800000001',
      priceMin: 5500000,
      priceMax: 7000000,
      configurations: JSON.stringify([
        { bhk: '1 BHK', size: '650 sqft', price: 5500000 },
        { bhk: '2 BHK', size: '850 sqft', price: 7000000 }
      ]),
      amenities: JSON.stringify(['Gym', 'Swimming Pool', 'Garden', 'Parking', 'Security']),
      featured: true,
      verified: true,
    },
    {
      slug: 'dwarka-rukmini-kamothe',
      title: 'Dwarka Rukmini',
      description: 'Spacious 1 & 2 BHK ready-to-move apartments near railway station.',
      area: 'Kamothe',
      propertyType: 'RESALE',
      status: 'READY',
      possessionYear: 2023,
      mahaReraNumber: 'P51800000002',
      priceMin: 6000000,
      priceMax: 7500000,
      configurations: JSON.stringify([
        { bhk: '1 BHK', size: '680 sqft', price: 6000000 },
        { bhk: '2 BHK', size: '900 sqft', price: 7500000 }
      ]),
      amenities: JSON.stringify(['Gym', 'Club House', 'Garden', 'Parking', '24x7 Security']),
      featured: true,
      verified: true,
    },
    {
      slug: 'tirupati-dhara-kamothe',
      title: 'Tirupati Dhara',
      description: 'Premium 1 & 2 BHK apartments with modern amenities and excellent connectivity.',
      area: 'Kamothe',
      propertyType: 'NEW_PROJECT',
      status: 'READY',
      possessionYear: 2024,
      mahaReraNumber: 'P51800000003',
      priceMin: 5800000,
      priceMax: 7200000,
      configurations: JSON.stringify([
        { bhk: '1 BHK', size: '660 sqft', price: 5800000 },
        { bhk: '2 BHK', size: '880 sqft', price: 7200000 }
      ]),
      amenities: JSON.stringify(['Gym', 'Swimming Pool', 'Garden', 'Parking', 'Power Backup']),
      featured: false,
      verified: true,
    },
    {
      slug: 'prem-pride-kharghar',
      title: 'Prem Pride',
      description: 'Luxurious 2 BHK apartments in prime Kharghar location.',
      area: 'Kharghar',
      propertyType: 'NEW_PROJECT',
      status: 'UNDER_CONSTRUCTION',
      possessionYear: 2025,
      mahaReraNumber: 'P51800000004',
      priceMin: 10800000,
      priceMax: 11600000,
      configurations: JSON.stringify([
        { bhk: '2 BHK', size: '1100 sqft', price: 10800000 },
        { bhk: '2 BHK Premium', size: '1200 sqft', price: 11600000 }
      ]),
      amenities: JSON.stringify(['Gym', 'Swimming Pool', 'Club House', 'Garden', 'Parking', 'Spa']),
      featured: false,
      verified: true,
    },
    {
      slug: 'tricity-luxuria-panvel',
      title: 'Tricity Luxuria',
      description: 'Affordable 1, 2 & 3 BHK apartments in upcoming Panvel area.',
      area: 'Panvel',
      propertyType: 'NEW_PROJECT',
      status: 'UNDER_CONSTRUCTION',
      possessionYear: 2026,
      mahaReraNumber: 'P51800000005',
      priceMin: 6500000,
      priceMax: 8500000,
      configurations: JSON.stringify([
        { bhk: '1 BHK', size: '650 sqft', price: 6500000 },
        { bhk: '2 BHK', size: '900 sqft', price: 7500000 },
        { bhk: '3 BHK', size: '1200 sqft', price: 8500000 }
      ]),
      amenities: JSON.stringify(['Gym', 'Garden', 'Parking', 'Security', 'Children Play Area']),
      featured: false,
      verified: true,
    },
  ];

  for (const property of properties) {
    await prisma.property.create({ data: property });
  }

  console.log('Created', properties.length, 'properties');

  // Create admin user (password: admin123)
  await prisma.user.create({
    data: {
      email: 'admin@thepropertyadviser.com',
      passwordHash: '$2a$10$rX5gLz6Z3vZ5Zz5Zz5Zz5uDnB.FKmxKdKKdKdKdKdKdKdKdKdKd',
      name: 'Admin User',
      role: 'ADMIN',
    },
  });

  console.log('Created admin user');
  console.log('Seeding completed!');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
