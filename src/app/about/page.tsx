import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Card, CardContent } from "@/components/ui/card";

export const metadata = {
  title: "About Us",
  description:
    "Learn about The Property Adviser - Your trusted partner in Navi Mumbai and Panvel real estate",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen bg-neutral-50">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
              About The Property Adviser
            </h1>

            <div className="prose prose-lg max-w-none mb-12">
              <p className="text-xl text-neutral-700 mb-8">
                Your trusted partner in finding the perfect property in Navi Mumbai
                and Panvel. With years of experience and a commitment to excellence,
                we make your property search seamless.
              </p>

              <Card className="mb-8">
                <CardContent className="p-8">
                  <h2 className="font-serif text-2xl font-bold mb-4">Our Story</h2>
                  <p className="text-neutral-700 mb-4">
                    The Property Adviser was founded with a simple mission: to make
                    property buying, selling, and renting easier for everyone in Navi
                    Mumbai and Panvel. We understand that finding the right property
                    is one of the most important decisions in your life, and we're
                    here to guide you every step of the way.
                  </p>
                  <p className="text-neutral-700">
                    With offices in Kamothe and Kharghar, we serve the entire Navi
                    Mumbai region, bringing together the best new projects, resale
                    properties, and rental options. Our team of experienced
                    professionals works tirelessly to ensure you find exactly what
                    you're looking for.
                  </p>
                </CardContent>
              </Card>

              <h2 className="font-serif text-3xl font-bold mb-6">What We Offer</h2>
              <div className="grid md:grid-cols-2 gap-6 mb-12">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-xl mb-2">🏗️ New Projects</h3>
                    <p className="text-neutral-600">
                      Access to the latest residential and commercial projects from
                      top developers in the region.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-xl mb-2">🏠 Resale Properties</h3>
                    <p className="text-neutral-600">
                      Curated selection of ready-to-move-in properties at great
                      prices.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-xl mb-2">🔑 Rentals</h3>
                    <p className="text-neutral-600">
                      Find your perfect rental home with our extensive database of
                      properties.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-xl mb-2">🏢 Commercial</h3>
                    <p className="text-neutral-600">
                      Office spaces, retail shops, and commercial properties for
                      your business.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <h2 className="font-serif text-3xl font-bold mb-6">Our Values</h2>
              <div className="space-y-6 mb-12">
                <div>
                  <h3 className="font-semibold text-xl mb-2">🎯 Transparency</h3>
                  <p className="text-neutral-700">
                    We believe in honest, transparent dealings. All our listings are
                    verified, and we provide accurate information at every step.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-xl mb-2">🤝 Customer First</h3>
                  <p className="text-neutral-700">
                    Your satisfaction is our priority. We listen to your needs and
                    work tirelessly to exceed your expectations.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-xl mb-2">💡 Innovation</h3>
                  <p className="text-neutral-700">
                    Our 24x7 AI assistant ensures you get instant answers to your
                    questions, even outside office hours.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-xl mb-2">📚 Expertise</h3>
                  <p className="text-neutral-700">
                    Years of experience in the Navi Mumbai real estate market give us
                    deep insights into trends, pricing, and neighborhoods.
                  </p>
                </div>
              </div>

              <Card className="bg-primary-50 border-primary-200">
                <CardContent className="p-8">
                  <h2 className="font-serif text-2xl font-bold mb-4">
                    Ready to Find Your Dream Home?
                  </h2>
                  <p className="text-neutral-700 mb-6">
                    Whether you're a first-time buyer, an investor, or looking to
                    sell, we're here to help. Get in touch with us today!
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <a
                      href="/contact"
                      className="inline-block bg-primary-700 text-white px-6 py-3 rounded-md font-medium hover:bg-primary-800 transition-colors"
                    >
                      Contact Us
                    </a>
                    <a
                      href="/listings"
                      className="inline-block border-2 border-primary-700 text-primary-700 px-6 py-3 rounded-md font-medium hover:bg-primary-50 transition-colors"
                    >
                      Browse Properties
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
