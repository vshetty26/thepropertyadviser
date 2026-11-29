import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { prisma } from "@/lib/db";
import Link from "next/link";

export default async function AdminLeadsPage() {
  const leads = await prisma.lead.findMany({
    where: { deletedAt: null },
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
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-serif text-3xl font-bold text-neutral-900">Leads</h1>
        <div className="text-sm text-neutral-600">{leads.length} total leads</div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Leads</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-neutral-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-700">
                    Name
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-700">
                    Phone
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-700">
                    Budget
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-700">
                    Area
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-700">
                    BHK
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-700">
                    Score
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-700">
                    Stage
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-700">
                    Source
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-700">
                    Created
                  </th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr
                    key={lead.id}
                    className="border-b border-neutral-100 hover:bg-neutral-50"
                  >
                    <td className="py-3 px-4 text-sm">
                      <Link
                        href={`/admin/leads/${lead.id}`}
                        className="text-primary-700 hover:underline font-medium"
                      >
                        {lead.name || "—"}
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-sm font-mono">{lead.phone}</td>
                    <td className="py-3 px-4 text-sm">{lead.budget || "—"}</td>
                    <td className="py-3 px-4 text-sm">
                      {lead.areas ? (typeof lead.areas === 'string' ? (JSON.parse(lead.areas).join?.(", ") || lead.areas) : lead.areas.join(", ")) : "—"}
                    </td>
                    <td className="py-3 px-4 text-sm">
                      {lead.bhk ? (typeof lead.bhk === 'string' ? (JSON.parse(lead.bhk).join?.(", ") || lead.bhk) : lead.bhk.join(", ")) : "—"}
                    </td>
                    <td className="py-3 px-4 text-sm">
                      <span
                        className={`inline-block px-2 py-1 rounded text-xs font-semibold ${
                          lead.score === "HOT"
                            ? "bg-red-100 text-red-700"
                            : lead.score === "WARM"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {lead.score}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm">
                      {lead.pipelineStage.replace(/_/g, " ")}
                    </td>
                    <td className="py-3 px-4 text-sm">
                      {lead.source.replace(/_/g, " ")}
                    </td>
                    <td className="py-3 px-4 text-sm text-neutral-600">
                      {new Date(lead.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
