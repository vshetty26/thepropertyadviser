"use server";

import { prisma } from "@/lib/db";
import { contactFormSchema, normalizePhone } from "@/lib/validation";
import { scoreLead } from "@/lib/leads/scoring";

export async function submitContactForm(formData: FormData) {
  try {
    const data = {
      name: formData.get("name") as string,
      phone: formData.get("phone") as string,
      email: formData.get("email") as string,
      message: formData.get("message") as string,
      consent: formData.get("consent") === "on",
    };

    const validated = contactFormSchema.parse(data);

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
          email: validated.email || null,
          source: "CONTACT_FORM",
          score: "COLD",
          consentGiven: true,
          consentDate: new Date(),
          consentChannel: "contact_form",
          consentText: "Consented via contact form",
        },
        include: { siteVisits: true },
      });

      await prisma.activity.create({
        data: {
          leadId: lead.id,
          type: "LEAD_CREATED",
          description: "Lead created via contact form",
        },
      });
    } else {
      // Update existing lead
      await prisma.lead.update({
        where: { id: lead.id },
        data: {
          name: validated.name,
          email: validated.email || lead.email,
          lastActivityAt: new Date(),
        },
      });
    }

    // Score the lead
    const scoreResult = scoreLead(lead);
    await prisma.lead.update({
      where: { id: lead.id },
      data: {
        score: scoreResult.score,
        scoreReason: scoreResult.reason,
      },
    });

    // Create note with the message
    await prisma.note.create({
      data: {
        leadId: lead.id,
        content: `Contact form message: ${validated.message}`,
        authorId: "system",
      },
    });

    return { success: true, message: "Thank you! We'll be in touch soon." };
  } catch (error: any) {
    console.error("Error submitting contact form:", error);
    return { success: false, error: error.message || "Failed to submit form" };
  }
}
