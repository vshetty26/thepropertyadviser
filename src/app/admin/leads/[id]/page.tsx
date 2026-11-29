import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";

export default async function LeadDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const lead = await prisma.lead.findUnique({
    where: { id: params.id },
    include: {
      siteVisits: {
        orderBy: { createdAt: "desc" },
      },
      notes: {
        orderBy: { createdAt: "desc" },
      },
      activities: {
        orderBy: { createdAt: "desc" },
        take: 20,
      },
      conversations: {
        include: {
          messages: {
            orderBy: { createdAt: "asc" },
            take: 50,
          },
        },
      },
    },
  });

  if (!lead) {
    notFound();
  }

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-neutral-900 mb-2">
        {lead.name || "Lead Details"}
      </h1>
      <p className="text-neutral-600 mb-8">{lead.phone}</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Contact Details */}
          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-neutral-600">Name</p>
                <p className="font-medium">{lead.name || "—"}</p>
              </div>
              <div>
                <p className="text-sm text-neutral-600">Phone</p>
                <p className="font-medium font-mono">{lead.phone}</p>
              </div>
              <div>
                <p className="text-sm text-neutral-600">Email</p>
                <p className="font-medium">{lead.email || "—"}</p>
              </div>
            </CardContent>
          </Card>

          {/* Preferences */}
          <Card>
            <CardHeader>
              <CardTitle>Property Preferences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-neutral-600">Budget</p>
                <p className="font-medium">{lead.budget || "—"}</p>
              </div>
              <div>
                <p className="text-sm text-neutral-600">Areas</p>
                <p className="font-medium">
                  {lead.areas ? (typeof lead.areas === 'string' ? (JSON.parse(lead.areas).join?.(", ") || lead.areas) : lead.areas.join(", ")) : "—"}
                </p>
              </div>
              <div>
                <p className="text-sm text-neutral-600">BHK</p>
                <p className="font-medium">
                  {lead.bhk ? (typeof lead.bhk === 'string' ? (JSON.parse(lead.bhk).join?.(", ") || lead.bhk) : lead.bhk.join(", ")) : "—"}
                </p>
              </div>
              <div>
                <p className="text-sm text-neutral-600">Property Type</p>
                <p className="font-medium">{lead.propertyType || "—"}</p>
              </div>
              <div>
                <p className="text-sm text-neutral-600">Purpose</p>
                <p className="font-medium">{lead.purpose || "—"}</p>
              </div>
              <div>
                <p className="text-sm text-neutral-600">Timeline</p>
                <p className="font-medium">
                  {lead.timeline ? lead.timeline.replace(/_/g, " ") : "—"}
                </p>
              </div>
              <div>
                <p className="text-sm text-neutral-600">Needs Loan</p>
                <p className="font-medium">
                  {lead.needsLoan === null ? "—" : lead.needsLoan ? "Yes" : "No"}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Site Visits */}
          {lead.siteVisits.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Site Visits</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {lead.siteVisits.map((visit) => (
                    <div
                      key={visit.id}
                      className="p-4 bg-neutral-50 rounded-lg"
                    >
                      <p className="font-semibold mb-1">{visit.propertyName}</p>
                      <p className="text-sm text-neutral-600">
                        {new Date(visit.preferredDate).toLocaleDateString()} •{" "}
                        {visit.preferredSlot.replace(/_/g, " ")}
                      </p>
                      <p className="text-sm mt-2">
                        <span
                          className={`inline-block px-2 py-1 rounded text-xs font-semibold ${
                            visit.status === "PENDING"
                              ? "bg-yellow-100 text-yellow-700"
                              : visit.status === "CONFIRMED"
                              ? "bg-green-100 text-green-700"
                              : visit.status === "COMPLETED"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {visit.status}
                        </span>
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Notes */}
          {lead.notes.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Notes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {lead.notes.map((note) => (
                    <div key={note.id} className="pb-4 border-b border-neutral-200 last:border-0">
                      <p className="text-sm mb-2">{note.content}</p>
                      <p className="text-xs text-neutral-500">
                        {new Date(note.createdAt).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Activity Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Activity Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {lead.activities.map((activity) => (
                  <div
                    key={activity.id}
                    className="pb-3 border-b border-neutral-100 last:border-0"
                  >
                    <p className="text-sm font-medium">
                      {activity.type.replace(/_/g, " ")}
                    </p>
                    <p className="text-sm text-neutral-600">
                      {activity.description}
                    </p>
                    <p className="text-xs text-neutral-500 mt-1">
                      {new Date(activity.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Score */}
          <Card>
            <CardHeader>
              <CardTitle>Lead Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <span
                  className={`inline-block px-4 py-2 rounded-lg text-2xl font-bold ${
                    lead.score === "HOT"
                      ? "bg-red-100 text-red-700"
                      : lead.score === "WARM"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-blue-100 text-blue-700"
                  }`}
                >
                  {lead.score}
                </span>
                {lead.scoreReason && (
                  <p className="text-sm text-neutral-600 mt-3">
                    {lead.scoreReason}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Pipeline */}
          <Card>
            <CardHeader>
              <CardTitle>Pipeline Stage</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-medium text-center">
                {lead.pipelineStage.replace(/_/g, " ")}
              </p>
            </CardContent>
          </Card>

          {/* Source */}
          <Card>
            <CardHeader>
              <CardTitle>Lead Source</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-medium text-center">
                {lead.source.replace(/_/g, " ")}
              </p>
            </CardContent>
          </Card>

          {/* Consent */}
          <Card>
            <CardHeader>
              <CardTitle>Consent</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm">
                <strong>Given:</strong>{" "}
                {lead.consentGiven ? "Yes" : "No"}
              </p>
              {lead.consentDate && (
                <p className="text-sm">
                  <strong>Date:</strong>{" "}
                  {new Date(lead.consentDate).toLocaleString()}
                </p>
              )}
              {lead.consentChannel && (
                <p className="text-sm">
                  <strong>Channel:</strong> {lead.consentChannel}
                </p>
              )}
            </CardContent>
          </Card>

          {/* Timestamps */}
          <Card>
            <CardHeader>
              <CardTitle>Timestamps</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm">
                <strong>Created:</strong>{" "}
                {new Date(lead.createdAt).toLocaleString()}
              </p>
              <p className="text-sm">
                <strong>Last Activity:</strong>{" "}
                {new Date(lead.lastActivityAt).toLocaleString()}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
