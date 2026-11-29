import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-primary-900 text-neutral-100">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="font-serif text-xl font-bold mb-4 text-white">
              {siteConfig.name}
            </h3>
            <p className="text-sm text-neutral-300 mb-4">
              {siteConfig.description}
            </p>
            <div className="space-y-2 text-sm">
              <p className="flex items-center">
                <span className="mr-2">📞</span>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="hover:text-accent-400 transition-colors"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center">
                <span className="mr-2">📧</span>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-accent-400 transition-colors"
                >
                  {siteConfig.email}
                </a>
              </p>
            </div>
          </div>

          {/* Footer Links */}
          {siteConfig.navigation.footer.map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold mb-4 text-white">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-neutral-300 hover:text-accent-400 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Office Hours */}
        <div className="mt-8 pt-8 border-t border-primary-800">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h5 className="font-semibold mb-2 text-white">Office Hours</h5>
              <p className="text-neutral-300">
                {siteConfig.officeHours.start} - {siteConfig.officeHours.end} IST
              </p>
              <p className="text-neutral-300">{siteConfig.officeHours.days}</p>
            </div>
            <div>
              <h5 className="font-semibold mb-2 text-white">Our Offices</h5>
              {siteConfig.offices.map((office) => (
                <p key={office.name} className="text-neutral-300">
                  {office.name}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-primary-800 text-center text-sm text-neutral-400">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
