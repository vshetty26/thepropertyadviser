import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;

    const area = searchParams.get("area");
    const type = searchParams.get("type");
    const bhk = searchParams.get("bhk")?.split(",");
    const budgetMin = searchParams.get("budgetMin");
    const budgetMax = searchParams.get("budgetMax");
    const status = searchParams.get("status");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = Math.min(parseInt(searchParams.get("limit") || "12"), 100);
    const sortBy = searchParams.get("sortBy") || "newest";

    // Build where clause
    const where: any = {
      verified: true,
    };

    if (area) {
      where.area = area.charAt(0).toUpperCase() + area.slice(1).toLowerCase();
    }

    if (type) {
      const typeMap: Record<string, string> = {
        new: "NEW_PROJECT",
        resale: "RESALE",
        rental: "RENTAL",
        commercial: "COMMERCIAL",
      };
      where.propertyType = typeMap[type] || "NEW_PROJECT";
    }

    if (budgetMin || budgetMax) {
      where.priceMin = {};
      if (budgetMin) where.priceMin.gte = parseInt(budgetMin);
      if (budgetMax) where.priceMin.lte = parseInt(budgetMax);
    }

    if (status) {
      where.status = status === "ready" ? "READY" : "UNDER_CONSTRUCTION";
    }

    // Build orderBy
    let orderBy: any = { createdAt: "desc" };
    if (sortBy === "price_asc") orderBy = { priceMin: "asc" };
    if (sortBy === "price_desc") orderBy = { priceMin: "desc" };
    if (sortBy === "possession") orderBy = { possessionYear: "asc" };

    // Get total count
    const total = await prisma.property.count({ where });

    // Get properties
    const properties = await prisma.property.findMany({
      where,
      select: {
        id: true,
        slug: true,
        title: true,
        area: true,
        priceMin: true,
        priceMax: true,
        configurations: true,
        status: true,
        possessionYear: true,
        images: {
          take: 1,
          orderBy: { order: "asc" },
          select: { url: true, alt: true },
        },
      },
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
    });

    return NextResponse.json({
      properties: properties.map((p) => ({
        ...p,
        primaryImage: p.images[0]?.url || "/images/placeholder/property-1.jpg",
        images: undefined,
      })),
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching properties:", error);
    return NextResponse.json(
      { error: "Failed to fetch properties" },
      { status: 500 }
    );
  }
}
