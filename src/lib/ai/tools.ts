/**
 * AI Assistant Tools
 * 
 * Function calling definitions for the assistant to:
 * - Search properties
 * - Capture lead information
 * - Book site visits
 * - Answer FAQs
 */

import { LLMTool } from './provider';

export const ASSISTANT_TOOLS: LLMTool[] = [
  {
    name: 'search_properties',
    description:
      'Search for properties based on user criteria like area, BHK configuration, budget range, property type, and status. Returns matching properties with key details.',
    parameters: {
      type: 'object',
      properties: {
        area: {
          type: 'string',
          description:
            'Location/area name (e.g., Kamothe, Kharghar, Panvel, Ulwe, Taloja)',
          enum: [
            'Kamothe',
            'Kharghar',
            'Panvel',
            'Ulwe',
            'Taloja',
            'Kalamboli',
            'Seawoods',
            'Nerul',
          ],
        },
        bhk: {
          type: 'array',
          description: 'BHK configurations (e.g., ["1 BHK", "2 BHK"])',
          items: {
            type: 'string',
            enum: ['1 BHK', '2 BHK', '3 BHK', '4 BHK', '5 BHK'],
          },
        },
        minBudget: {
          type: 'number',
          description: 'Minimum budget in lakhs (e.g., 50 for 50L)',
        },
        maxBudget: {
          type: 'number',
          description: 'Maximum budget in lakhs (e.g., 100 for 1Cr)',
        },
        propertyType: {
          type: 'string',
          description: 'Type of property',
          enum: ['NEW_PROJECT', 'RESALE', 'RENTAL', 'COMMERCIAL'],
        },
        status: {
          type: 'string',
          description: 'Construction status',
          enum: ['READY', 'UNDER_CONSTRUCTION'],
        },
        limit: {
          type: 'number',
          description: 'Maximum number of properties to return (default: 5)',
        },
      },
      required: [],
    },
  },
  {
    name: 'capture_lead_info',
    description:
      'Capture or update lead information from the conversation. Use this when the user shares their contact details, budget, preferences, or requirements. Only include fields that the user has explicitly provided.',
    parameters: {
      type: 'object',
      properties: {
        name: {
          type: 'string',
          description: "User's full name",
        },
        phone: {
          type: 'string',
          description: 'Phone number (10 digits, will be normalized)',
        },
        email: {
          type: 'string',
          description: 'Email address',
        },
        budget: {
          type: 'string',
          description:
            'Budget range as string (e.g., "50L-75L", "1Cr-1.5Cr", "below 80L")',
        },
        areas: {
          type: 'array',
          description: 'Preferred areas/locations',
          items: {
            type: 'string',
          },
        },
        bhk: {
          type: 'array',
          description: 'Preferred BHK configurations',
          items: {
            type: 'string',
            enum: ['1 BHK', '2 BHK', '3 BHK', '4 BHK', '5 BHK'],
          },
        },
        propertyType: {
          type: 'string',
          description: 'Preferred property type',
          enum: ['NEW_PROJECT', 'RESALE', 'RENTAL', 'COMMERCIAL'],
        },
        purpose: {
          type: 'string',
          description: 'Purpose of purchase/inquiry',
          enum: ['BUY', 'RENT', 'INVEST'],
        },
        timeline: {
          type: 'string',
          description: 'When they plan to move/purchase',
          enum: [
            'WITHIN_1_MONTH',
            'WITHIN_3_MONTHS',
            'WITHIN_6_MONTHS',
            'WITHIN_1_YEAR',
            'JUST_LOOKING',
          ],
        },
        needsLoan: {
          type: 'boolean',
          description: 'Whether they need a home loan',
        },
        propertyId: {
          type: 'string',
          description: 'ID of property they are interested in (if any)',
        },
      },
      required: ['phone'],
    },
  },
  {
    name: 'book_site_visit',
    description:
      'Book a site visit for a property. Requires property name/ID, preferred date, and time slot. Use this when user wants to schedule a property viewing.',
    parameters: {
      type: 'object',
      properties: {
        propertyName: {
          type: 'string',
          description: 'Name of the property to visit',
        },
        propertyId: {
          type: 'string',
          description: 'Property ID (if known)',
        },
        preferredDate: {
          type: 'string',
          description: 'Preferred date in YYYY-MM-DD format',
        },
        preferredSlot: {
          type: 'string',
          description: 'Preferred time slot',
          enum: ['MORNING_10_12', 'AFTERNOON_12_3', 'EVENING_3_7'],
        },
      },
      required: ['propertyName', 'preferredDate', 'preferredSlot'],
    },
  },
  {
    name: 'calculate_emi',
    description:
      'Calculate EMI (Equated Monthly Installment) for a home loan. Requires principal amount, interest rate, and tenure in years.',
    parameters: {
      type: 'object',
      properties: {
        principal: {
          type: 'number',
          description: 'Principal loan amount in lakhs (e.g., 50 for 50L)',
        },
        interestRate: {
          type: 'number',
          description: 'Annual interest rate percentage (e.g., 8.5 for 8.5%)',
        },
        tenureYears: {
          type: 'number',
          description: 'Loan tenure in years (e.g., 20)',
        },
      },
      required: ['principal', 'interestRate', 'tenureYears'],
    },
  },
  {
    name: 'get_property_details',
    description:
      'Get detailed information about a specific property by its ID or slug. Returns full property details including configurations, amenities, images, and floor plans.',
    parameters: {
      type: 'object',
      properties: {
        propertyId: {
          type: 'string',
          description: 'Property ID (cuid) or slug',
        },
      },
      required: ['propertyId'],
    },
  },
  {
    name: 'request_callback',
    description:
      'Schedule a callback from a sales agent. Use when user wants to speak with someone or needs detailed assistance. Requires phone number and optionally a preferred time.',
    parameters: {
      type: 'object',
      properties: {
        preferredTime: {
          type: 'string',
          description:
            'Preferred callback time (e.g., "morning", "after 6pm", "tomorrow")',
        },
        reason: {
          type: 'string',
          description: 'Reason for callback (optional)',
        },
      },
      required: [],
    },
  },
];

/**
 * Tool execution functions
 */

import { db } from '@/lib/db';

// SQLite doesn't support enums, so we define them manually
type PropertyType = 'NEW_PROJECT' | 'RESALE' | 'RENTAL' | 'COMMERCIAL';
type PropertyStatus = 'READY' | 'UNDER_CONSTRUCTION';

export async function executeSearchProperties(args: {
  area?: string;
  bhk?: string[];
  minBudget?: number;
  maxBudget?: number;
  propertyType?: PropertyType;
  status?: PropertyStatus;
  limit?: number;
}) {
  const where: any = {};

  if (args.area) {
    where.area = args.area;
  }

  if (args.propertyType) {
    where.propertyType = args.propertyType;
  }

  if (args.status) {
    where.status = args.status;
  }

  // Budget filter (convert lakhs to rupees)
  if (args.minBudget || args.maxBudget) {
    where.AND = [];
    if (args.minBudget) {
      where.AND.push({ priceMin: { gte: args.minBudget * 100000 } });
    }
    if (args.maxBudget) {
      where.AND.push({ priceMax: { lte: args.maxBudget * 100000 } });
    }
  }

  const properties = await db.property.findMany({
    where,
    include: {
      images: {
        take: 1,
        orderBy: { order: 'asc' },
      },
    },
    take: args.limit || 5,
    orderBy: [{ featured: 'desc' }, { createdAt: 'desc' }],
  });

  return properties.map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    area: p.area,
    propertyType: p.propertyType,
    status: p.status,
    priceRange: `₹${(p.priceMin / 100000).toFixed(0)}L - ${p.priceMax ? `₹${(p.priceMax / 100000).toFixed(0)}L` : 'onwards'}`,
    configurations: p.configurations,
    featured: p.featured,
    image: p.images[0]?.url || null,
  }));
}

export async function executeCaptureLeadInfo(
  args: {
    name?: string;
    phone: string;
    email?: string;
    budget?: string;
    areas?: string[];
    bhk?: string[];
    propertyType?: PropertyType;
    purpose?: 'BUY' | 'RENT' | 'INVEST';
    timeline?:
      | 'WITHIN_1_MONTH'
      | 'WITHIN_3_MONTHS'
      | 'WITHIN_6_MONTHS'
      | 'WITHIN_1_YEAR'
      | 'JUST_LOOKING';
    needsLoan?: boolean;
    propertyId?: string;
  },
  source: 'WEB_CHAT' | 'WHATSAPP',
  consentText?: string
) {
  const { scoreLead } = await import('@/lib/leads/scoring');

  // Normalize phone
  const normalizedPhone = args.phone.replace(/\D/g, '');
  if (normalizedPhone.length !== 10) {
    throw new Error('Phone number must be 10 digits');
  }

  // Check if lead exists
  const existingLead = await db.lead.findUnique({
    where: { phone: normalizedPhone },
  });

  const leadData = {
    name: args.name || existingLead?.name,
    phone: normalizedPhone,
    email: args.email || existingLead?.email,
    budget: args.budget || existingLead?.budget,
    areas: (args.areas ? JSON.stringify(args.areas) : existingLead?.areas) as any,
    bhk: (args.bhk ? JSON.stringify(args.bhk) : existingLead?.bhk) as any,
    propertyType: args.propertyType || existingLead?.propertyType,
    purpose: args.purpose || existingLead?.purpose,
    timeline: args.timeline || existingLead?.timeline,
    needsLoan: args.needsLoan ?? existingLead?.needsLoan,
    propertyId: args.propertyId || existingLead?.propertyId,
    source,
    consentGiven: !!consentText,
    consentDate: consentText ? new Date() : existingLead?.consentDate,
    consentChannel: consentText ? source : existingLead?.consentChannel,
    consentText: consentText || existingLead?.consentText,
    lastActivityAt: new Date(),
  };

  // Score the lead
  const { score, reason } = scoreLead(leadData as any);
  (leadData as any).score = score;
  (leadData as any).scoreReason = reason;

  if (existingLead) {
    // Update existing lead
    const updated = await db.lead.update({
      where: { id: existingLead.id },
      data: leadData as any,
    });

    // Log activity
    await db.activity.create({
      data: {
        leadId: updated.id,
        type: 'LEAD_CREATED',
        description: 'Lead information updated',
        metadata: JSON.stringify({ updatedFields: Object.keys(args) }),
      },
    });

    return { leadId: updated.id, isNew: false, score };
  } else {
    // Create new lead
    const created = await db.lead.create({
      data: leadData as any,
    });

    // Log activity
    await db.activity.create({
      data: {
        leadId: created.id,
        type: 'LEAD_CREATED',
        description: 'New lead captured',
        metadata: JSON.stringify({ source }),
      },
    });

    return { leadId: created.id, isNew: true, score };
  }
}

export async function executeBookSiteVisit(
  leadId: string,
  args: {
    propertyName: string;
    propertyId?: string;
    preferredDate: string;
    preferredSlot: 'MORNING_10_12' | 'AFTERNOON_12_3' | 'EVENING_3_7';
  }
) {
  const siteVisit = await db.siteVisit.create({
    data: {
      leadId,
      propertyId: args.propertyId,
      propertyName: args.propertyName,
      preferredDate: new Date(args.preferredDate),
      preferredSlot: args.preferredSlot,
    },
  });

  // Update lead pipeline stage
  await db.lead.update({
    where: { id: leadId },
    data: {
      pipelineStage: 'VISIT_BOOKED',
      lastActivityAt: new Date(),
    },
  });

  // Log activity
  await db.activity.create({
    data: {
      leadId,
      type: 'SITE_VISIT_BOOKED',
      description: `Site visit booked for ${args.propertyName}`,
      metadata: JSON.stringify({
        propertyName: args.propertyName,
        preferredDate: args.preferredDate,
        preferredSlot: args.preferredSlot,
      }),
    },
  });

  return {
    siteVisitId: siteVisit.id,
    status: 'PENDING',
    message: 'Site visit booked successfully. Our team will confirm shortly.',
  };
}

export async function executeCalculateEMI(args: {
  principal: number;
  interestRate: number;
  tenureYears: number;
}) {
  const { principal, interestRate, tenureYears } = args;

  // Convert to monthly values
  const monthlyRate = interestRate / 12 / 100;
  const tenureMonths = tenureYears * 12;
  const principalRupees = principal * 100000;

  // EMI formula: P * r * (1 + r)^n / ((1 + r)^n - 1)
  const emi =
    (principalRupees * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
    (Math.pow(1 + monthlyRate, tenureMonths) - 1);

  const totalAmount = emi * tenureMonths;
  const totalInterest = totalAmount - principalRupees;

  return {
    emi: Math.round(emi),
    totalAmount: Math.round(totalAmount),
    totalInterest: Math.round(totalInterest),
    principal: principalRupees,
    formatted: {
      emi: `₹${(emi / 1000).toFixed(2)}K/month`,
      totalAmount: `₹${(totalAmount / 100000).toFixed(2)}L`,
      totalInterest: `₹${(totalInterest / 100000).toFixed(2)}L`,
    },
  };
}

export async function executeGetPropertyDetails(args: { propertyId: string }) {
  const property = await db.property.findFirst({
    where: {
      OR: [{ id: args.propertyId }, { slug: args.propertyId }],
    },
    include: {
      images: {
        orderBy: { order: 'asc' },
      },
      floorPlans: true,
    },
  });

  if (!property) {
    throw new Error('Property not found');
  }

  return {
    id: property.id,
    slug: property.slug,
    title: property.title,
    description: property.description,
    area: property.area,
    propertyType: property.propertyType,
    status: property.status,
    possessionYear: property.possessionYear,
    mahaReraNumber: property.mahaReraNumber,
    priceRange: `₹${(property.priceMin / 100000).toFixed(0)}L - ${property.priceMax ? `₹${(property.priceMax / 100000).toFixed(0)}L` : 'onwards'}`,
    configurations: property.configurations,
    amenities: property.amenities,
    images: property.images.map((img) => ({
      url: img.url,
      alt: img.alt,
    })),
    floorPlans: property.floorPlans.map((fp) => ({
      title: fp.title,
      url: fp.url,
    })),
  };
}

export async function executeRequestCallback(
  leadId: string,
  args: {
    preferredTime?: string;
    reason?: string;
  }
) {
  // Update lead stage if not already contacted
  await db.lead.update({
    where: { id: leadId },
    data: {
      pipelineStage: 'NEW',
      lastActivityAt: new Date(),
    },
  });

  // Log activity
  await db.activity.create({
    data: {
      leadId,
      type: 'MESSAGE_RECEIVED',
      description: 'Callback requested',
      metadata: JSON.stringify(args),
    },
  });

  return {
    success: true,
    message:
      "Thank you! I've notified our team. You'll receive a call during business hours (10 AM - 7 PM IST).",
  };
}
