import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create sample properties
  const properties = [
    {
      slug: "geecee-emerald-kharghar",
      title: "GeeCee Emerald",
      description:
        "Premium residential project in Kharghar with world-class amenities. Modern architecture and spacious layouts.",
      area: "Kharghar",
      propertyType: "NEW_PROJECT" as const,
      status: "UNDER_CONSTRUCTION" as const,
      possessionYear: 2027,
      mahaReraNumber: "P52100012345",
      priceMin: 15100000,
      priceMax: 25000000,
      configurations: [
        { bhk: "2", size: 850, unit: "sqft", price: 15100000 },
        { bhk: "3", size: 1200, unit: "sqft", price: 19500000 },
        { bhk: "4", size: 1600, unit: "sqft", price: 25000000 },
      ],
      amenities: [
        "Swimming Pool",
        "Gym",
        "Clubhouse",
        "Garden",
        "Children's Play Area",
        "24x7 Security",
        "Parking",
        "Power Backup",
      ],
      featured: true,
      verified: true,
    },
    {
      slug: "dwarka-rukmini-kamothe",
      title: "Dwarka Rukmini",
      description:
        "Ready to move 2 BHK apartments in Kamothe. Well-connected location with excellent amenities.",
      area: "Kamothe",
      propertyType: "NEW_PROJECT" as const,
      status: "READY" as const,
      possessionYear: 2024,
      mahaReraNumber: "P52100067890",
      priceMin: 9900000,
      priceMax: null,
      configurations: [{ bhk: "2", size: 850, unit: "sqft", price: 9900000 }],
      amenities: [
        "Gym",
        "Garden",
        "24x7 Security",
        "Parking",
        "Power Backup",
        "Lift",
      ],
      featured: true,
      verified: true,
    },
    {
      slug: "tirupati-dhara-kamothe",
      title: "Tirupati Dhara",
      description:
        "Spacious 2 BHK resale apartment in prime Kamothe location. Ready to move with all modern amenities.",
      area: "Kamothe",
      propertyType: "RESALE" as const,
      status: "READY" as const,
      possessionYear: 2024,
      priceMin: 11000000,
      priceMax: null,
      configurations: [{ bhk: "2", size: 900, unit: "sqft", price: 11000000 }],
      amenities: [
        "Gym",
        "Garden",
        "Security",
        "Parking",
        "Power Backup",
        "Lift",
      ],
      featured: true,
      verified: true,
    },
    {
      slug: "prem-pride-kamothe",
      title: "Prem Pride",
      description:
        "Affordable 1 BHK resale apartment in Kamothe. Perfect for first-time homebuyers.",
      area: "Kamothe",
      propertyType: "RESALE" as const,
      status: "READY" as const,
      possessionYear: 2023,
      priceMin: 6000000,
      priceMax: null,
      configurations: [{ bhk: "1", size: 600, unit: "sqft", price: 6000000 }],
      amenities: ["Security", "Parking", "Power Backup", "Lift"],
      featured: false,
      verified: true,
    },
    {
      slug: "tricity-luxuria-kamothe",
      title: "Tricity Luxuria",
      description:
        "Compact 1 BHK resale apartment with modern amenities. Great investment opportunity.",
      area: "Kamothe",
      propertyType: "RESALE" as const,
      status: "READY" as const,
      possessionYear: 2023,
      priceMin: 6700000,
      priceMax: null,
      configurations: [{ bhk: "1", size: 580, unit: "sqft", price: 6700000 }],
      amenities: ["Gym", "Security", "Parking", "Lift"],
      featured: false,
      verified: true,
    },
  ];

  for (const property of properties) {
    await prisma.property.upsert({
      where: { slug: property.slug },
      update: {},
      create: property,
    });
  }

  console.log("✅ Created 5 sample properties");

  // Create sample admin user
  const bcrypt = await import("bcryptjs");
  const passwordHash = await bcrypt.hash("admin123", 10);

  await prisma.user.upsert({
    where: { email: "admin@thepropertyadviser.com" },
    update: {},
    create: {
      email: "admin@thepropertyadviser.com",
      passwordHash,
      name: "Admin User",
      role: "ADMIN",
    },
  });

  console.log("✅ Created admin user (admin@thepropertyadviser.com / admin123)");

  console.log("🎉 Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
