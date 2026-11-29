export function WhyChooseUs() {
  const features = [
    {
      icon: "🏆",
      title: "Expert Guidance",
      description:
        "Years of experience in Navi Mumbai and Panvel real estate market",
    },
    {
      icon: "🤖",
      title: "24x7 AI Assistant",
      description:
        "Get instant answers to your property questions, any time of day",
    },
    {
      icon: "✅",
      title: "Verified Properties",
      description:
        "All listings verified with MahaRERA compliance and accurate details",
    },
    {
      icon: "🤝",
      title: "Personalized Service",
      description:
        "Dedicated agents to understand your needs and find the perfect match",
    },
    {
      icon: "💰",
      title: "Best Deals",
      description:
        "Access to exclusive projects and negotiated prices for our clients",
    },
    {
      icon: "📍",
      title: "Local Expertise",
      description:
        "Deep knowledge of Kharghar, Kamothe, Panvel and surrounding areas",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
            Why Choose The Property Adviser?
          </h2>
          <p className="text-lg text-neutral-600">
            We combine technology with personalized service to make your property search seamless
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-lg hover:bg-neutral-50 transition-colors"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="font-serif text-xl font-semibold text-neutral-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-neutral-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
