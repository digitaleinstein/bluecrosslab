/**
 * Bluecross Laboratory — Single Source of Truth Configuration
 * -----------------------------------------------------------
 * Update the placeholder values below with your exact details
 * from your Google Business Profile (GBP). Changes take effect
 * automatically across the entire website — no build step needed.
 */

window.SITE_CONFIG = {
  businessName: "Bluecross Laboratory",
  brandTagline: "Nadiad",
  city: "Nadiad, Gujarat, India",
  copyrightYear: "2026",

  // Verified public listing details for Blue Cross Clinical Laboratory, Nadiad:
  // (Please confirm which mobile number receives WhatsApp bookings — see note in README.)
  address: "Opposite Santram Tower, Santram Mandir Road, Dumral Bazar, Junaraopura, Nadiad, Gujarat – 387001",
  phoneDisplay: "+91 84879 34953 (Landline: 0268-2563655)",
  phoneNumber: "+918487934953",
  landlineDisplay: "0268-2563655",
  whatsappNumber: "918487934953", // Primary public mobile number (confirm if 919824091504 is preferred for WhatsApp)
  openingHours: "Daily: 8:00 AM – 9:30 PM (Morning fasting slots available — confirm holiday timings)",

  // Google Maps & Reviews Links:
  googleRating: "See Live Reviews & Rating on Google Maps",
  googleReviewUrl:
    "https://www.google.com/maps/search/?api=1&query=Blue+Cross+Clinical+Laboratory+Santram+Tower+Nadiad+Gujarat+387001",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Blue%20Cross%20Clinical%20Laboratory%2C%20Opposite%20Santram%20Tower%2C%20Nadiad%2C%20Gujarat%20387001&t=&z=16&ie=UTF8&iwloc=&output=embed",

  // Default WhatsApp messages
  defaultHeroWhatsAppMessage:
    "Hi, I want to book a Home Sample Collection in Nadiad at Bluecross Laboratory. Please share available morning slots.",
  defaultStickyWhatsAppMessage:
    "Hi, I want to book a Full Body Checkup at Bluecross Laboratory Nadiad",

  // 7 Full Body Checkup Packages
  packages: [
    {
      id: "essential-1000",
      name: "Essential Health Checkup",
      price: "₹1,000",
      priceValue: 1000,
      tagline: "Quick annual screening for adults",
      focus:
        "Complete Blood Count (CBC), Fasting Blood Sugar, Basic Kidney & Liver markers, Urine Routine.",
      highlights: [
        "Complete Blood Count (CBC)",
        "Fasting Blood Sugar",
        "Basic Kidney & Liver markers",
        "Urine Routine"
      ],
      fasting: "10–12 hours recommended",
      reportTime: "Same Day on WhatsApp",
      badge: null,
      featured: false
    },
    {
      id: "basic-2000",
      name: "Basic Full Body Checkup",
      price: "₹2,000",
      priceValue: 2000,
      tagline: "Core preventive wellness panel",
      focus:
        "CBC, Diabetes screening (FBS + HbA1c), Lipid Profile (Cholesterol), Liver Function (LFT), Kidney Function (KFT), Thyroid (TSH).",
      highlights: [
        "CBC & Diabetes Screening (FBS + HbA1c)",
        "Lipid Profile (Cholesterol)",
        "Liver Function (LFT) & Kidney Function (KFT)",
        "Thyroid (TSH)"
      ],
      fasting: "10–12 hours recommended",
      reportTime: "Same Day on WhatsApp",
      badge: null,
      featured: false
    },
    {
      id: "comprehensive-3000",
      name: "Comprehensive Checkup",
      price: "₹3,000",
      priceValue: 3000,
      tagline: "Complete yearly health checkup for men & women",
      focus:
        "Everything in ₹2,000 + Complete Thyroid Profile (T3, T4, TSH), Vitamin D or B12, Electrolytes, Iron Studies.",
      highlights: [
        "Everything in Basic (₹2,000) Package",
        "Complete Thyroid Profile (T3, T4, TSH)",
        "Vitamin D or Vitamin B12",
        "Electrolytes & Iron Studies"
      ],
      fasting: "10–12 hours recommended",
      reportTime: "Same Day on WhatsApp",
      badge: { text: "MOST POPULAR", type: "popular" },
      featured: true
    },
    {
      id: "advanced-4000",
      name: "Advanced Wellness Panel",
      price: "₹4,000",
      priceValue: 4000,
      tagline: "Deeper preventive screening for busy professionals",
      focus:
        "Full Organ Profile (LFT, KFT, Lipid, Cardiac risk markers), HbA1c, Complete Thyroid, Vitamin D & B12, Iron, Calcium & Bone markers.",
      highlights: [
        "Full Organ Profile (LFT, KFT, Lipid, Cardiac risk)",
        "HbA1c & Complete Thyroid Profile",
        "Vitamin D & Vitamin B12",
        "Iron, Calcium & Bone markers"
      ],
      fasting: "10–12 hours recommended",
      reportTime: "Same Day on WhatsApp",
      badge: null,
      featured: false
    },
    {
      id: "executive-senior-7000",
      name: "Executive / Senior Checkup",
      price: "₹7,000",
      priceValue: 7000,
      tagline: "Thorough cardiac, metabolic & organ health assessment",
      focus:
        "Advanced Cardiac risk markers, Complete Diabetes & Thyroid, Full Vitamin & Mineral panel, Rheumatoid/Inflammation markers, Liver & Kidney detailed panels.",
      highlights: [
        "Advanced Cardiac risk markers",
        "Complete Diabetes & Thyroid panels",
        "Full Vitamin, Mineral & Inflammation markers",
        "Detailed Liver & Kidney panels"
      ],
      fasting: "10–12 hours recommended",
      reportTime: "Same Day / 24 Hrs on WhatsApp",
      badge: { text: "BEST FOR SENIORS · 40+", type: "senior" },
      featured: false
    },
    {
      id: "master-10000",
      name: "Master Health Checkup",
      price: "₹10,000",
      priceValue: 10000,
      tagline: "Complete head-to-toe preventive diagnostic screening",
      focus:
        "Comprehensive hormone, cardiac, diabetes, bone, autoimmune/inflammation, allergy or tumor marker screenings + full vitamin/mineral profiles.",
      highlights: [
        "Comprehensive Hormone, Cardiac & Diabetes panels",
        "Bone, Autoimmune & Inflammation screening",
        "Allergy or Tumor marker screenings",
        "Full Vitamin & Mineral profiles"
      ],
      fasting: "10–12 hours recommended",
      reportTime: "Within 24 Hours on WhatsApp",
      badge: null,
      featured: false
    },
    {
      id: "platinum-12000",
      name: "Platinum Full Body Checkup",
      price: "₹12,000",
      priceValue: 12000,
      tagline: "Our most extensive executive diagnostic package",
      focus:
        "Complete master panel with expanded cardiac risk, full hormonal profile, specialized organ & preventive screening markers, plus priority home collection and report consultation support.",
      highlights: [
        "Complete Master Panel with expanded Cardiac risk",
        "Full Hormonal & specialized organ screening",
        "Priority morning home sample collection",
        "Report consultation support included"
      ],
      fasting: "10–12 hours recommended",
      reportTime: "Within 24 Hours on WhatsApp",
      badge: { text: "FLAGSHIP EXECUTIVE PANEL", type: "platinum" },
      featured: false,
      wide: true
    }
  ],

  // 3 Patient Testimonials (replace with verified reviews from your GBP)
  reviews: [
    {
      name: "Verified Patient",
      location: "Nadiad",
      rating: 5,
      tag: "Fast WhatsApp Reports",
      quote:
        "Booked a full body checkup on WhatsApp. Very smooth process and we received clear digital reports right on our phone the same day."
    },
    {
      name: "Verified Patient",
      location: "Nadiad",
      rating: 5,
      tag: "Polite Home Collection",
      quote:
        "The technician arrived right on time in the morning and took the blood sample very gently and hygienically. Ideal service for senior citizens at home."
    },
    {
      name: "Verified Patient",
      location: "Nadiad",
      rating: 5,
      tag: "Accurate & Reliable",
      quote:
        "Clean facility, transparent package pricing without hidden charges, and trustworthy reports that our family doctor was happy to review."
    }
  ]
};
