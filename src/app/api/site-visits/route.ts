import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { siteVisitSchema, normalizePhone } from "@/lib/validation";
import { scoreLead } from "@/lib/leads/scoring";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = siteVisitSchema.parse(body);

    // Normalize phone
    const phone = normalizePhone(validated.phone);

    // Find or create lead
    let lead = await prisma.lead.findUnique({
      where: { phone },
      include: { siteVisits: true },
    });

    if (!lead) {
      lead = await prisma.lead.create({
        data: {
          name: validated.name,
          phone,
          source: "SITE_VISIT_FORM",
          score: "COLD",
          consentGiven: true,
          consentDate: new Date(),
          consentChannel: "site_visit_form",
          consentText: "Consented via site visit booking form",
        },
        include: { siteVisits: true },
      });

      await prisma.activity.create({
        data: {
          leadId: lead.id,
          type: "LEAD_CREATED",
          description: "Lead created via site visit form",
        },
      });
    }

    // Create site visit
    const siteVisit = await prisma.siteVisit.create({
      data: {
        leadId: lead.id,
        propertyName: validated.propertyName,
        preferredDate: new Date(validated.preferredDate),
        preferredSlot: validated.preferredSlot,
        status: "PENDING",
      },
    });

    // Update lead
    await prisma.lead.update({
      where: { id: lead.id },
      data: {
        pipelineStage: "VISIT_BOOKED",
        lastActivityAt: new Date(),
      },
    });

    // Re-score (site visit booked = HOT)
    const updatedLead = await prisma.lead.findUnique({
      where: { id: lead.id },
      include: { siteVisits: true },
    });

    if (updatedLead) {
      const scoreResult = scoreLead(updatedLead);
      await prisma.lead.update({
        where: { id: lead.id },
        data: {
          score: scoreResult.score,
          scoreReason: scoreResult.reason,
        },
      });
    }

    // Create activity
    await prisma.activity.create({
      data: {
        leadId: lead.id,
        type: "SITE_VISIT_BOOKED",
        description: `Site visit booked for ${validated.propertyName}`,
        metadata: {
          siteVisitId: siteVisit.id,
          date: validated.preferredDate,
          slot: validated.preferredSlot,
        },
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Site visit booked successfully",
        siteVisitId: siteVisit.id,
        leadId: lead.id,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Error booking site visit:", error);
    return NextResponse.json(
      { error: error.message || "Failed to book site visit" },
      { status: 400 }
    );
  }
}
