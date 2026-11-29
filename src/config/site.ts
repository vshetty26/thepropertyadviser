export const siteConfig = {
  name: "The Property Adviser",
  description:
    "Find your dream home in Navi Mumbai and Panvel. New projects, resale properties, and rentals with expert guidance.",
  url: "https://thepropertyadviser.com",
  phone: "+919768768795",
  phoneDisplay: "+91 97687 68795",
  email: "info@thepropertyadviser.com",

  offices: [
    {
      name: "Kamothe Office (Head Office)",
      address: "Kamothe, Navi Mumbai, Maharashtra",
      isHeadOffice: true,
    },
    {
      name: "Kharghar Office",
      address: "Kharghar, Navi Mumbai, Maharashtra",
      isHeadOffice: false,
    },
  ],

  officeHours: {
    start: "10:00 AM",
    end: "7:00 PM",
    timezone: "IST",
    days: "Monday to Sunday",
  },

  navigation: {
    main: [
      { name: "Home", href: "/" },
      { name: "New Projects", href: "/listings?type=new" },
      { name: "Resale", href: "/listings?type=resale" },
      { name: "Rentals", href: "/listings?type=rental" },
      { name: "About", href: "/about" },
      { name: "Contact", href: "/contact" },
      { name: "Blog", href: "/blog" },
    ],
    footer: [
      {
        title: "Properties",
        links: [
          { name: "New Projects", href: "/listings?type=new" },
          { name: "Resale", href: "/listings?type=resale" },
          { name: "Rentals", href: "/listings?type=rental" },
          { name: "Commercial", href: "/listings?type=commercial" },
        ],
      },
      {
        title: "Areas",
        links: [
          { name: "Kharghar", href: "/listings?area=kharghar" },
          { name: "Kamothe", href: "/listings?area=kamothe" },
          { name: "Panvel", href: "/listings?area=panvel" },
        ],
      },
      {
        title: "Company",
        links: [
          { name: "About Us", href: "/about" },
          { name: "Contact", href: "/contact" },
          { name: "Blog", href: "/blog" },
        ],
      },
      {
        title: "Legal",
        links: [
          { name: "Privacy Policy", href: "/privacy" },
          { name: "Terms of Service", href: "/terms" },
        ],
      },
    ],
  },

  social: {
    whatsapp: `https://wa.me/919768768795`,
    facebook: "#",
    instagram: "#",
  },
} as const;
