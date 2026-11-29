import Link from "next/link";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-neutral-100">
      <header className="bg-white border-b border-neutral-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/admin" className="font-serif text-xl font-bold text-primary-700">
              Admin Dashboard
            </Link>
            <nav className="flex items-center space-x-6">
              <Link
                href="/admin"
                className="text-sm font-medium text-neutral-700 hover:text-primary-700"
              >
                Dashboard
              </Link>
              <Link
                href="/admin/leads"
                className="text-sm font-medium text-neutral-700 hover:text-primary-700"
              >
                Leads
              </Link>
              <Link
                href="/admin/properties"
                className="text-sm font-medium text-neutral-700 hover:text-primary-700"
              >
                Properties
              </Link>
              <Link
                href="/"
                className="text-sm font-medium text-neutral-500 hover:text-neutral-700"
              >
                ← Back to Site
              </Link>
            </nav>
          </div>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">{children}</main>
    </div>
  );
}
