"use server";

import { prisma } from "@/lib/db";
import { siteVisitSchema, normalizePhone } from "@/lib/validation";
import { scoreLead } from "@/lib/leads/scoring";

export async function bookSiteVisit(formData: FormData) {
  try {
    const data = {
      propertyName: formData.get("propertyName") as string,
      name: formData.get("name") as string,
      phone: formData.get("phone") as string,
      preferredDate: formData.get("preferredDate") as string,
      preferredSlot: formData.get("preferredSlot") as string,
      consent: formData.get("consent") === "on",
    };

    const validated = siteVisitSchema.parse(data);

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
        preferredSlot: validated.preferredSlot as any,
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

    return {
      success: true,
      message: `Site visit booked for ${new Date(validated.preferredDate).toLocaleDateString()}`,
      siteVisitId: siteVisit.id,
    };
  } catch (error: any) {
    console.error("Error booking site visit:", error);
    return { success: false, error: error.message || "Failed to book site visit" };
  }
}
