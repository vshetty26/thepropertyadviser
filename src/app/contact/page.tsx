import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Contact Us",
  description: "Get in touch with The Property Adviser - Offices in Kamothe and Kharghar",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen bg-neutral-50">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-6xl mx-auto">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-neutral-900 mb-4 text-center">
              Contact Us
            </h1>
            <p className="text-xl text-neutral-600 mb-12 text-center">
              We're here to help you find your dream property. Reach out to us anytime!
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Contact Information */}
              <div>
                <Card className="mb-6">
                  <CardHeader>
                    <CardTitle>📞 Phone</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <a
                      href={`tel:${siteConfig.phone}`}
                      className="text-lg text-primary-700 font-semibold hover:underline"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                    <p className="text-sm text-neutral-600 mt-2">
                      Available {siteConfig.officeHours.days}
                    </p>
                    <p className="text-sm text-neutral-600">
                      {siteConfig.officeHours.start} - {siteConfig.officeHours.end} IST
                    </p>
                  </CardContent>
                </Card>

                <Card className="mb-6">
                  <CardHeader>
                    <CardTitle>📧 Email</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-lg text-primary-700 font-semibold hover:underline"
                    >
                      {siteConfig.email}
                    </a>
                    <p className="text-sm text-neutral-600 mt-2">
                      We'll respond within 24 hours
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>💬 WhatsApp</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <a
                      href={siteConfig.social.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="accent" className="w-full">
                        Message us on WhatsApp
                      </Button>
                    </a>
                    <p className="text-sm text-neutral-600 mt-3">
                      Get instant responses with our AI assistant, available 24x7!
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Form */}
              <Card>
                <CardHeader>
                  <CardTitle>Send us a message</CardTitle>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4">
                    <div>
                      <Label htmlFor="name">Name *</Label>
                      <Input id="name" name="name" required className="mt-1" />
                    </div>

                    <div>
                      <Label htmlFor="phone">Phone *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="message">Message *</Label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        className="flex w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 mt-1"
                      />
                    </div>

                    <div className="flex items-start space-x-2">
                      <input
                        type="checkbox"
                        id="consent"
                        required
                        className="mt-1"
                      />
                      <Label htmlFor="consent" className="text-sm font-normal">
                        I consent to The Property Adviser storing my contact details to
                        respond to this enquiry. *
                      </Label>
                    </div>

                    <Button type="submit" className="w-full">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Office Locations */}
            <h2 className="font-serif text-3xl font-bold text-neutral-900 mb-6 text-center">
              Our Offices
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {siteConfig.offices.map((office) => (
                <Card key={office.name}>
                  <CardHeader>
                    <CardTitle>
                      {office.name}
                      {office.isHeadOffice && (
                        <span className="ml-2 text-sm font-normal text-accent-600">
                          (Head Office)
                        </span>
                      )}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-neutral-700 mb-4">{office.address}</p>
                    <div className="bg-neutral-100 h-48 rounded-md flex items-center justify-center">
                      <p className="text-neutral-500">Map placeholder</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
