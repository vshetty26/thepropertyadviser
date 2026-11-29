import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { prisma } from "@/lib/db";
import Link from "next/link";

export default async function AdminDashboard() {
  // Get metrics
  const totalLeads = await prisma.lead.count({
    where: { deletedAt: null },
  });

  const hotLeads = await prisma.lead.count({
    where: { score: "HOT", deletedAt: null },
  });

  const warmLeads = await prisma.lead.count({
    where: { score: "WARM", deletedAt: null },
  });

  const coldLeads = await prisma.lead.count({
    where: { score: "COLD", deletedAt: null },
  });

  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);

  const todayLeads = await prisma.lead.count({
    where: {
      createdAt: { gte: todayStart },
      deletedAt: null,
    },
  });

  // Get recent leads
  const recentLeads = await prisma.lead.findMany({
    where: { deletedAt: null },
    select: {
      id: true,
      name: true,
      phone: true,
      score: true,
      pipelineStage: true,
      source: true,
      createdAt: true,
    },
    orderBy: { createdAt: "desc" },
    take: 10,
  });

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-neutral-900 mb-8">
        Dashboard
      </h1>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-neutral-600">
              Total Leads
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{totalLeads}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-red-600">
              Hot Leads
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-red-600">{hotLeads}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-yellow-600">
              Warm Leads
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-yellow-600">{warmLeads}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-blue-600">
              Cold Leads
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-blue-600">{coldLeads}</p>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Today's New Leads</CardTitle>
            <span className="text-2xl font-bold text-accent-600">
              {todayLeads}
            </span>
          </div>
        </CardHeader>
      </Card>

      {/* Recent Leads */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Recent Leads</CardTitle>
            <Link
              href="/admin/leads"
              className="text-sm text-primary-700 hover:underline"
            >
              View All →
            </Link>
          </div>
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
                {recentLeads.map((lead) => (
                  <tr
                    key={lead.id}
                    className="border-b border-neutral-100 hover:bg-neutral-50"
                  >
                    <td className="py-3 px-4 text-sm">
                      <Link
                        href={`/admin/leads/${lead.id}`}
                        className="text-primary-700 hover:underline"
                      >
                        {lead.name || "—"}
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-sm font-mono">{lead.phone}</td>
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
                    <td className="py-3 px-4 text-sm">{lead.pipelineStage}</td>
                    <td className="py-3 px-4 text-sm">{lead.source}</td>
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
