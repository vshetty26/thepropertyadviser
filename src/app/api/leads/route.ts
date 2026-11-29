import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { leadSchema, normalizePhone } from "@/lib/validation";
import { scoreLead } from "@/lib/leads/scoring";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = leadSchema.parse(body);

    // Normalize phone
    const phone = normalizePhone(validated.phone);

    // Check if lead exists
    const existingLead = await prisma.lead.findUnique({
      where: { phone },
      include: { siteVisits: true },
    });

    if (existingLead) {
      // Update existing lead
      const updated = await prisma.lead.update({
        where: { phone },
        data: {
          name: validated.name || existingLead.name,
          email: validated.email || existingLead.email,
          budget: validated.budget || existingLead.budget,
          areas: validated.areas || existingLead.areas,
          bhk: validated.bhk || existingLead.bhk,
          propertyType: validated.propertyType || existingLead.propertyType,
          purpose: validated.purpose || existingLead.purpose,
          timeline: validated.timeline || existingLead.timeline,
          needsLoan: validated.needsLoan ?? existingLead.needsLoan,
          lastActivityAt: new Date(),
        },
        include: { siteVisits: true },
      });

      // Re-score
      const scoreResult = scoreLead(updated);
      await prisma.lead.update({
        where: { id: updated.id },
        data: {
          score: scoreResult.score,
          scoreReason: scoreResult.reason,
        },
      });

      return NextResponse.json({ leadId: updated.id });
    }

    // Create new lead
    const newLead = await prisma.lead.create({
      data: {
        name: validated.name,
        phone,
        email: validated.email || null,
        budget: validated.budget,
        areas: validated.areas || [],
        bhk: validated.bhk || [],
        propertyType: validated.propertyType,
        purpose: validated.purpose,
        timeline: validated.timeline,
        needsLoan: validated.needsLoan,
        source: "CONTACT_FORM",
        score: "COLD",
        consentGiven: true,
        consentDate: new Date(),
        consentChannel: "contact_form",
      },
      include: { siteVisits: true },
    });

    // Score the lead
    const scoreResult = scoreLead(newLead);
    await prisma.lead.update({
      where: { id: newLead.id },
      data: {
        score: scoreResult.score,
        scoreReason: scoreResult.reason,
      },
    });

    // Create activity
    await prisma.activity.create({
      data: {
        leadId: newLead.id,
        type: "LEAD_CREATED",
        description: "Lead created via contact form",
      },
    });

    return NextResponse.json({ leadId: newLead.id }, { status: 201 });
  } catch (error: any) {
    console.error("Error creating lead:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create lead" },
      { status: 400 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;

    const score = searchParams.getAll("score");
    const dateFrom = searchParams.get("dateFrom");
    const dateTo = searchParams.get("dateTo");
    const pipelineStage = searchParams.getAll("pipelineStage");
    const source = searchParams.getAll("source");
    const search = searchParams.get("search");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = Math.min(parseInt(searchParams.get("limit") || "20"), 100);

    // Build where clause
    const where: any = {
      deletedAt: null,
    };

    if (score.length > 0) {
      where.score = { in: score };
    }

    if (dateFrom || dateTo) {
      where.createdAt = {};
      if (dateFrom) where.createdAt.gte = new Date(dateFrom);
      if (dateTo) where.createdAt.lte = new Date(dateTo);
    }

    if (pipelineStage.length > 0) {
      where.pipelineStage = { in: pipelineStage };
    }

    if (source.length > 0) {
      where.source = { in: source };
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { phone: { contains: search } },
      ];
    }

    // Get total count
    const total = await prisma.lead.count({ where });

    // Get leads
    const leads = await prisma.lead.findMany({
      where,
      select: {
        id: true,
        name: true,
        phone: true,
        budget: true,
        areas: true,
        bhk: true,
        score: true,
        scoreReason: true,
        pipelineStage: true,
        source: true,
        createdAt: true,
        lastActivityAt: true,
      },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    });

    return NextResponse.json({
      leads,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching leads:", error);
    return NextResponse.json(
      { error: "Failed to fetch leads" },
      { status: 500 }
    );
  }
}
