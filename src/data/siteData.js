const envValue = (key, fallback = "") => {
  const value = import.meta.env[key];
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
};

const phoneHrefFrom = (phone) => `tel:${phone.replace(/[^+\d]/g, "")}`;

const contactEmail = envValue("VITE_CONTACT_EMAIL", "bookings@sculptmd.co.uk");
const contactPhoneHeader = envValue("VITE_CONTACT_PHONE_HEADER", "02070461354");
const contactPhoneFooter = envValue("VITE_CONTACT_PHONE_FOOTER", "(+44)7824 044333");
const contactAddress = envValue("VITE_CONTACT_ADDRESS", "2-4, Great Eastern Street, London, EC2A 3NW");
const contactAddressHref = envValue(
  "VITE_CONTACT_ADDRESS_HREF",
  "https://www.google.com/maps/search/?api=1&query=2-4%20Great%20Eastern%20Street%2C%20London%2C%20EC2A%203NW"
);

export const bookingUrl =
  "https://www.fresha.com/book-now/sculptmd-b8y9nldf/all-offer?share=true&pId=2554634";

export const googleReviewUrl =
  "https://www.google.com/maps/search/?api=1&query=SculptMD%2C%202-4%20Great%20Eastern%20Street%2C%20London";

export const googleReviewsConfig = {
  apiKey: envValue("VITE_GOOGLE_MAPS_API_KEY"),
  placeId: envValue("VITE_GOOGLE_PLACE_ID"),
  query: "SculptMD, 2-4 Great Eastern Street, London"
};

export const media = {
  hero: "https://sculptmd.co.uk/wp-content/uploads/2026/07/herosection.webp",
  sofwaveTreatment:
    "https://sculptmd.co.uk/wp-content/uploads/elementor/thumbs/Rectangle-23818-rd96om125uagcl4msvy0xcriyv4l97m7nnyciti2mc.webp",
  emsculptAesthetic:
    "https://sculptmd.co.uk/wp-content/uploads/elementor/thumbs/Rectangle-23819-1-rd97gg13as8k2y1ksuu5fk7de00j5jatdlh2xlteom.webp",
  emsculptFunctional:
    "https://sculptmd.co.uk/wp-content/uploads/elementor/thumbs/Rectangle-23818-1-rd98pxfyb56t3h9iq2upxapbmd8u3d1mk3ur0jcmec.webp",
  emsella:
    "https://sculptmd.co.uk/wp-content/uploads/elementor/thumbs/Rectangle-23819-1-1-rd98vcyfwzpjbxt3y96mlo056en5chbwo85wuc07tg.webp",
  ctaPeople:
    "https://sculptmd.co.uk/wp-content/uploads/2025/10/Rectangle-23821-1-e1760593108188.webp",
  clinicLogo: "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1063.webp",
  fdaLogo: "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1088.webp",
  resultAbdomenSideBefore: "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1093-1.webp",
  resultAbdomenSideAfter: "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1092.webp",
  resultAbdomenFrontBefore: "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1093-2.webp",
  resultAbdomenFrontAfter: "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1092-1.webp",
  resultArmsBefore: "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1094.webp",
  resultArmsAfter: "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1095.webp",
  resultGlutesBefore: "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1094-1-1.webp",
  resultGlutesAfter: "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1093-4.webp",
  resultSofwaveNeckBefore: "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1093-5-1.webp",
  resultSofwaveNeckAfter: "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1092-3-1.webp",
  resultSofwaveAcneBefore: "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1093-6.webp",
  resultSofwaveAcneAfter: "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1092-4.webp",
  resultSofwaveFullFaceBefore: "https://sculptmd.co.uk/wp-content/uploads/2026/06/Group-1092-5_1779198713716.webp",
  resultSofwaveFullFaceAfter: "https://sculptmd.co.uk/wp-content/uploads/2026/06/Group-1093-7_1779198713715.webp",
  resultSofwaveNeckChinBefore: "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1093-8.webp",
  resultSofwaveNeckChinAfter: "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1092-6.webp"
};

export const resultImages = [
  "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1093-1.webp",
  "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1092.webp",
  "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1093-2.webp",
  "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1092-1.webp",
  "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1094.webp",
  "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1095.webp",
  "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1094-1-1.webp",
  "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1093-4.webp"
];

export const contact = {
  phoneHeader: contactPhoneHeader,
  phoneFooter: contactPhoneFooter,
  email: contactEmail,
  leadRecipientEmail: envValue("VITE_LEAD_RECIPIENT_EMAIL", contactEmail),
  address: contactAddress,
  hours: envValue("VITE_CONTACT_HOURS", "Monday - Saturday, 11am - 8pm"),
  phoneHeaderHref: envValue("VITE_CONTACT_PHONE_HEADER_HREF", phoneHrefFrom(contactPhoneHeader)),
  phoneHref: envValue("VITE_CONTACT_PHONE_HREF", phoneHrefFrom(contactPhoneFooter)),
  emailHref: `mailto:${contactEmail}`,
  addressHref: contactAddressHref
};

export const navLinks = [
  { label: "About Clinic", path: "/about-clinic/" },
  { label: "Sofwave", path: "/sofwave-skin-tightening-lifting/" },
  { label: "EMSella", path: "/emsella-pelvic-floor-confidence-boost/" },
  { label: "EMSculpt NEO Aesthetic", path: "/emsculpt-neo-build-muscle-burn-fat/" },
  { label: "EMSculpt NEO Functional", path: "/emsculpt-neo-pain-relief-posture-support/" }
];

export const legalLinks = [
  { label: "Privacy Policy", path: "/privacy-policy-2/" },
  { label: "Terms & Conditions", path: "/terms-conditions/" },
  { label: "Disclaimer", path: "/disclaimer/" },
  { label: "Cookie Policy", path: "/cookie-policy/" }
];

export const legalPages = {
  "privacy-policy-2": {
    title: "Privacy Policy",
    intro:
      "At SculptMD, we are committed to protecting and respecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your personal data in accordance with UK law and the General Data Protection Regulation (GDPR).",
    sections: [
      {
        title: "1. Information We Collect",
        text: "When you book a consultation, subscribe to our newsletter, or use our website, we may collect the following information:",
        items: [
          "Name and contact details (email, phone number);",
          "Booking details and treatment history;",
          "Payment information (processed securely via third-party providers);",
          "Technical data such as cookies and IP addresses."
        ]
      },
      {
        title: "2. How We Use Your Data",
        text: "We process your personal data for the following purposes:",
        items: [
          "To manage and confirm bookings and appointments;",
          "To provide treatment-related information and reminders;",
          "To send updates, offers, and newsletters (with your consent);",
          "To ensure compliance with safety and medical standards;",
          "To improve the functionality of our website and services."
        ]
      },
      {
        title: "3. Data Sharing",
        text: "We never sell or rent your personal data. Information may only be shared with:",
        items: [
          "Licensed practitioners within our clinic;",
          "Trusted third-party service providers (IT, payment processors);",
          "Regulatory authorities when required by law."
        ]
      },
      {
        title: "4. Data Retention",
        text:
          "We retain your data only as long as necessary for medical, legal, or administrative purposes. You may request deletion at any time unless retention is required by law."
      },
      {
        title: "5. Your Rights",
        text: "You have the right to:",
        items: [
          "Access the personal data we hold about you;",
          "Request corrections or deletions;",
          "Withdraw consent for marketing communications;",
          "File a complaint with the UK Information Commissioner's Office (ICO)."
        ]
      }
    ],
    outro: "For any privacy-related inquiries, please contact us at",
    showContactEmail: true
  },
  "terms-conditions": {
    title: "Terms & Conditions",
    intro:
      "These Terms & Conditions govern the use of our website and the booking of treatments at SculptMD. By making a booking or using our site, you agree to the following terms:",
    sections: [
      {
        title: "1. Treatments and Medical Considerations",
        items: [
          "All treatments are non-invasive and carried out using FDA and CE-approved devices.",
          "Individual results may vary depending on body type, medical history, and lifestyle factors.",
          "It is your responsibility to disclose relevant health conditions or contraindications."
        ]
      },
      {
        title: "2. Pricing and Payments",
        items: [
          "All prices are displayed in GBP.",
          "Promotional offers are time-limited and subject to availability.",
          "No hidden fees or compulsory packages apply."
        ]
      },
      {
        title: "3. Liability",
        items: [
          "While we adhere to the highest safety and professional standards, SculptMD is not liable for results that vary from expectations.",
          "Information provided on the website is for educational purposes only and does not substitute medical advice."
        ]
      }
    ]
  },
  disclaimer: {
    title: "Disclaimer",
    intro:
      "The information provided on this website is for educational and informational purposes only. It is not intended as a substitute for professional medical advice, diagnosis, or treatment.",
    sections: [
      {
        items: [
          "All procedures offered at SculptMD are non-invasive, medically approved, and carried out by qualified practitioners.",
          "Results vary depending on each patient's physiology, lifestyle, and adherence to post-treatment recommendations.",
          "Before undergoing any treatment, patients are required to attend a consultation to assess suitability and discuss potential outcomes.",
          "Any reliance on the information on this site is at your own risk.",
          "In case of medical concerns, always consult your GP or a licensed healthcare provider."
        ]
      }
    ]
  },
  "cookie-policy": {
    title: "Cookie Policy",
    intro: "This website uses cookies to ensure proper functionality, improve user experience, and analyze traffic.",
    sections: [
      {
        title: "1. What Are Cookies?",
        text:
          "Cookies are small files stored on your device when you access our site. They allow us to recognize returning users and provide a smoother browsing experience."
      },
      {
        title: "2. Types of Cookies We Use",
        items: [
          "Essential Cookies - Required for website navigation and booking system.",
          "Analytical Cookies - Collect data on how visitors use the website, such as Google Analytics.",
          "Marketing Cookies - Used to deliver relevant advertisements and offers."
        ]
      },
      {
        title: "3. Managing Cookies",
        text:
          "You can disable or delete cookies via your browser settings. Please note that certain site functions, including booking, may not work correctly if cookies are disabled."
      }
    ],
    outro: "By continuing to use our website, you consent to our use of cookies as described above."
  }
};

export const reviews = [
  {
    name: "moory ma",
    text: "I just tried emsculpt neo. It was a really smooth and great experience. The therapist is really friendly and professional. Would like to do some more treatment in the future. Love it !"
  },
  {
    name: "Ammarah Valimohamed",
    text: "I had my Sofwave treatment at Sculpt and I’m so glad I went for it. At 60, I felt like my skin was starting to look tired, but this treatment has completely refreshed it. My face feels tighter, more lifted, and brighter."
  },
  {
    name: "Mitchy Kamambo",
    text: "Just had my first SoftWave treatment at Sculpt and I’m lowkey obsessed already! The vibe was super chill, Kelly was so nice, and she really explained what was going on so I wasn’t nervous."
  },
  {
    name: "Dee Dee",
    text: "I had 4 sessions of the emsculp neo and can really see a difference! The treatment itself was a strange feeling on my tummy but completely painless."
  },
  {
    name: "May Mccarron",
    text: "I had a SoftWave treatment with Kelly and couldn’t be happier with the experience. Kelly was absolutely lovely, warm, professional, and incredibly patient."
  }
];

export const homeTreatments = [
  {
    title: "Sofwave — Skin Tightening & Lifting",
    price: "from £1350",
    offer: "Only one session needed",
    description:
      "Cutting-edge ultrasound technology designed to restore youthful firmness, smoothness, and natural glow. Safe, non-invasive, and clinically proven.",
    highlights: [
      "Boosts natural collagen & elastin",
      "Suitable for all skin types",
      "FDA-cleared for skin tightening & lifting",
      "Zero downtime"
    ],
    path: "/sofwave-skin-tightening-lifting/",
    imageLabel: "Sofwave Skin Tightening & Lifting",
    imageSrc: media.sofwaveTreatment
  },
  {
    title: "EMSculpt NEO — Build Muscle & Burn Fat",
    price: "£199 per session",
    offer: "1 Free session after 5 visits & No hidden costs",
    description:
      "The most effective way to strengthen muscles, burn fat, and reshape your body in just 30 minutes — no surgery, no downtime.",
    highlights: ["1 Free Session After 5 Visits", "No Package Needed", "Quick, comfortable treatment", "Zero downtime"],
    path: "/emsculpt-neo-build-muscle-burn-fat/",
    imageLabel: "EMsculpt Burn fat Machine",
    imageSrc: media.emsculptAesthetic
  },
  {
    title: "EMSculpt NEO — Pain Relief & Posture Support",
    price: "£199 per session",
    offer: "1 Free session after 5 visits & No hidden costs",
    description:
      "FDA-approved treatment designed to reduce daily aches, stiffness, and poor posture. Ideal for office workers and those with joint or back pain.",
    highlights: ["30-minute treatment", "No Package Needed", "Quick, comfortable", "Zero downtime"],
    path: "/emsculpt-neo-pain-relief-posture-support/",
    imageLabel: "EMSculpt NEO — Pain Relief & Posture Support",
    imageSrc: media.emsculptFunctional
  },
  {
    title: "EMSella — Pelvic Floor & Confidence Boost",
    price: "£99 per session",
    offer: "1 Free session after 5 visits & No hidden costs",
    description:
      "The ultimate non-invasive solution for urinary incontinence, pelvic floor strength, and enhanced sexual health — all while staying fully clothed.",
    highlights: ["1 Free Session After 5 Visits", "No Package Needed", "Zero downtime", "Comfortable 30-minute sessions"],
    path: "/emsella-pelvic-floor-confidence-boost/",
    imageLabel: "EMSella Pelvic Floor & Confidence Boost",
    imageSrc: media.emsella
  }
];

export const pages = {
  home: {
    metaTitle: "Non-Surgical Body Contouring London | SculptMD Clinic",
    hero: {
      eyebrow: "Doctor Led Aesthetics",
      title: "Treatments in Liverpool St, London at Unbeatable prices",
      text: "Confidence, shaped through clinical expertise. Enhancing natural beauty with personalized care and ethical precision",
      imageSrc: media.hero
    }
  },
  about: {
    metaTitle: "About SculptMD | Advanced Aesthetic Clinic",
    title: "About SculptMD London",
    introTitle: "Technology that Transforms - Expertise that Defines",
    paragraphs: [
      "In a city filled with aesthetic clinics, SculptMD stands apart for one simple reason: every treatment we offer is rooted in medical expertise and technological precision, not marketing trends.",
      "While many clinics rely on pre-packaged solutions or beauty-led procedures, our approach is scientific and doctor-led. We combine FDA-approved, non-surgical treatments with advanced body and facial technologies designed to achieve visible, lasting results - safely.",
      "At SculptMD we are dedicated to delivering a high level of clinical expertise and safety. We adhere to international standards and provide each patient with an individualised, medically grounded approach"
    ],
    imageSrc: media.clinicLogo,
    practitioner: {
      name: "Ms. Kelly Brearley",
      title: "Results, safety, and natural enhancement",
      imageSrc: media.ctaPeople,
      paragraphs: [
        "Our clinic is led by Ms. Kelly Brearley, a certified aesthetic practitioner with over 10 years of experience in aesthetic treatments. Educated and trained in the UK, Ms. Brearley continuously expands her expertise through advanced certifications in facial rejuvenation, body contouring, and non-invasive pain therapy.",
        "Renowned for her precision, empathy, and artistry, she takes a fully personalized approach to every client. Each consultation begins with a detailed assessment to understand your anatomy, lifestyle, and goals - ensuring your treatment plan delivers visible yet natural results.",
        "At SculptMD, our clinic is also overseen by experienced medical doctors, ensuring that every treatment meets the highest standards of patient safety, ethical practice, and medical excellence. This medical oversight enhances patient trust and provides reassurance that your care is guided by clinical expertise at every step."
      ]
    }
  }
};

const sharedEmsculptContraindications = [
  "Pregnancy, breastfeeding or < 6 weeks postpartum",
  "Metal implants in or near the treatment area (e.g., metal rods, plates, screws, or joint replacements)",
  "Electronic implants such as: Pacemakers, Defibrillators, Neurostimulators, Cochlear implants and drug pumps",
  "Active cancer",
  "Heart conditions",
  "Open wounds or skin infections in the treatment area",
  "Epilepsy",
  "Graves disease",
  "Severe varicose veins or vascular conditions in the treatment area",
  "< 3 months post-surgery",
  "Hemorrhagic or bleeding conditions",
  "Contagious skin disease over the treatment area"
];

export const treatmentPages = [
  {
    slug: "sofwave",
    path: "/sofwave-skin-tightening-lifting/",
    metaTitle: "Sofwave Skin Tightening & Lifting London | SculptMD",
    title: "Sofwave Treatment London — Skin Tightening & Lifting",
    subtitle: "Lift, firm & smooth your skin",
    price: "From £1350",
    note: "Only one session needed",
    imageLabel: "Neck Condition Before and After Treatment",
    imageSrc: media.sofwaveTreatment,
    intro: [
      "Sofwave™ — next-generation ultrasound technology for skin rejuvenation.",
      "This innovative treatment uses patented Synchronous Ultrasound Parallel Beam (SUPERB™) technology to naturally stimulate collagen and elastin production within the mid-dermis. It restores youthful firmness, smoothness, and radiance — without injections, pain, or downtime.",
      "Safe, non-invasive, and clinically proven. FDA-cleared and suitable for all skin types, Sofwave delivers visible lifting, wrinkle reduction, and improved skin texture after just one session. The perfect choice for those seeking natural, refreshed results without surgery."
    ],
    stats: ["97% IMPROVEMENT IN ACNE SCARS", "80% Eybrow Lift", "84.5% Chin and Neck Lift", "86% Reduction in Wrinkles"],
    featureTitle: "Why Choose Sofwave Treatment London?",
    featureText:
      "FDA-cleared, non-invasive lifting and rejuvenation technology designed to restore youthful firmness and smoothness — safely and effectively.",
    features: [
      "Reduce facial lines and wrinkles",
      "Lift the eyebrows (non-surgical brow lift, up to 4 mm)",
      "Tighten and lift neck tissue (non-surgical neck lift)",
      "Lift lax submental (beneath-the-chin) tissue (non-surgical facelift)",
      "Improve the appearance of acne scars"
    ],
    sections: [
      {
        title: "How Sofwave™ Works",
        text: [
          "Powered by SUPERB™ (Synchronous Ultrasound Parallel Beam) technology, Sofwave delivers precise ultrasound energy to the mid-dermal layer, where collagen and elastin are naturally produced.",
          "This controlled fractional heating triggers your skin’s natural regeneration process — tightening, firming, and smoothing — without damaging the surface or compromising the skin barrier.",
          "The result: visibly lifted, smoother, and more radiant skin — naturally, safely, and with no downtime."
        ]
      }
    ],
    packages: [
      {
        title: "Full Face & Neck",
        price: "£2500",
        text: "Comprehensive rejuvenation for the entire face and neck area.",
        items: ["Neck", "Jowls", "Chin", "Jawline", "Smile Lines", "Cheeks", "Eyes", "Forehead", "Brows"]
      },
      {
        title: "Full Face & Jawline",
        price: "£1500",
        text: "Targeted lifting and contouring from forehead to jawline for a refreshed, youthful appearance.",
        items: ["Jowls", "Chin", "Jawline", "Smile Lines", "Cheeks", "Eyes", "Forehead", "Brows", "(No Neck)"]
      },
      {
        title: "Lower Face",
        price: "£1350",
        text: "Refine and define your lower facial contour with focused treatment to smooth and tighten sagging skin.",
        items: ["Neck", "Jowls", "Chin", "Jawline"]
      },
      {
        title: "Upper Face",
        price: "£1350",
        text: "Smooth fine lines and lift tired features for a brighter, more open expression.",
        items: ["Smile Lines", "Cheeks", "Eyes", "Brows", "Forehead"]
      }
    ],
    faqTitle: "Everything you need to know about Sofwave",
    faqs: [
      {
        q: "What is Sofwave therapy?",
        a: "Softwave is a non-invasive treatment that uses advanced acoustic sound wave technology to stimulate collagen production, reduce inflammation, and promote skin tightening and tissue repair."
      },
      {
        q: "When will I see results?",
        a: "Some improvement can be seen as early as 4–6 weeks, with optimal results developing over 3–6 months as new collagen continues to build."
      },
      {
        q: "How long do results last?",
        a: "Results typically last 12–18 months, depending on your age, skin condition, and lifestyle. Maintenance treatments can help prolong results."
      },
      {
        q: "How is Sofwave better than HIFU (High-Intensity Focused Ultrasound)?",
        a: "While both Sofwave and HIFU aim to tighten skin using ultrasound energy, Sofwave offers a safer, more comfortable, and more consistent experience – with better patient satisfaction."
      },
      {
        q: "What Can I Expect During a Sofwave Treatment?",
        a: "When you arrive our clinician will begin with a brief consultation to confirm your treatment goals, review your medical history, and ensure Sofwave is suitable for you. Then we will clean your skin and apply numbing cream to the area."
      },
      {
        q: "How long does the treatment take?",
        a: "When you arrive we apply numbing cream and it takes 45minutes for the numbing cream to work. The the treatment time is 30minutes – 1 hour depending on the treatment area."
      }
    ],
    results: [
      {
        label: "Sofwave - Neck",
        beforeSrc: media.resultSofwaveNeckBefore,
        afterSrc: media.resultSofwaveNeckAfter,
        note: "Taken 3 months after one treatment"
      },
      {
        label: "Sofwave - Acne Scars",
        beforeSrc: media.resultSofwaveAcneBefore,
        afterSrc: media.resultSofwaveAcneAfter,
        note: "Taken 3 months after one treatment"
      },
      {
        label: "Sofwave - Full Face and Neck",
        beforeSrc: media.resultSofwaveFullFaceBefore,
        afterSrc: media.resultSofwaveFullFaceAfter,
        note: "Taken 12 months after one treatment"
      },
      {
        label: "Sofwave-Neck and Chin",
        beforeSrc: media.resultSofwaveNeckChinBefore,
        afterSrc: media.resultSofwaveNeckChinAfter,
        note: "Taken after one treatment"
      }
    ]
  },
  {
    slug: "emsella",
    path: "/emsella-pelvic-floor-confidence-boost/",
    metaTitle: "EMSella Pelvic Floor Treatment London | From £99 | SculptMD",
    title: "EMSella Treatment London — Pelvic Floor & Confidence Boost",
    subtitle: "Reclaim Pelvic Wellness",
    price: "£99 per session",
    note: "No package needed",
    imageLabel: "EMSella Pelvic Floor and Confidence Boost",
    imageSrc: media.emsella,
    intro: [
      "Weak pelvic floor muscles can cause discomfort, urinary leakage, reduced confidence, and lower back or hip instability — common after childbirth, with aging, or due to sedentary lifestyles. EMSella is a non-invasive, FDA-cleared treatment using high-intensity focused electromagnetic (HIFEM) energy to stimulate thousands of contractions, retraining and strengthening the pelvic floor far beyond what exercise can achieve.",
      "No undressing or downtime is needed — you simply sit comfortably while EMSella works. The treatment improves bladder control, enhances intimacy, supports core and hip stability, and is safe for women at all life stages. Quick sessions can lead to noticeable improvement after just a few treatments, helping women regain control, confidence, and pelvic wellness."
    ],
    stats: ["95% CUSTOMER SATISFACTION", "1 free session after 5 visits", "-79% DISCOMFORT", "REMAIN FULLY CLOTHED"],
    featureTitle: "Advanced Pelvic Health Treatment for Women & Men",
    featureText:
      "Clinically proven, non-invasive therapy to restore pelvic strength, improve bladder control, and enhance sexual wellness.",
    features: [],
    sections: [
      {
        title: "EMSELLA for Women",
        text: [
          "£99 per session",
          "Restore Strength. Reclaim Confidence.",
          "Pelvic floor weakness can affect bladder control, intimacy, and overall comfort — often due to childbirth, menopause, or hormonal changes. EMSella uses advanced HIFEM technology to strengthen deep pelvic muscles, enhance circulation, and restore muscle tone — all without downtime or discomfort."
        ],
        listTitle: "Benefits:",
        items: [
          "Treats stress & urge incontinence",
          "Supports postpartum recovery",
          "Aids menopause-related muscle decline",
          "Improves intimacy & sexual wellness",
          "Helps alleviate mild to moderate prolapse symptoms"
        ]
      },
      {
        title: "EMSELLA for Men",
        text: [
          "£99 per session",
          "Rebuild Strength. Restore Control. Revive Confidence.",
          "Pelvic floor weakness can affect bladder control and sexual performance, often due to aging or prostate surgery. EMSella is a non-invasive treatment that strengthens pelvic muscles and improves blood flow with HIFEM energy, restoring control and vitality."
        ],
        listTitle: "Benefits:",
        items: [
          "Improves erectile function & stamina",
          "Treats stress & urge incontinence",
          "Supports recovery after prostate surgery",
          "Promotes core stability and confidence",
          "Helps manage symptoms of Erectile Dysfunction (ED)"
        ]
      },
      {
        title: "One Session = 11,000 Kegel Exercises",
        text: [
          "Effortless Strength. Real Results.",
          "In just one comfortable, 30-minute EMSella session, you experience the equivalent of 11,000 Kegel exercises — without any effort or discomfort.",
          "Strengthen your pelvic floor, improve control, and restore confidence — all while simply sitting back and relaxing."
        ]
      },
      {
        title: "How Does EMSella Work?",
        text: [
          "EMSella uses advanced High-Intensity Focused Electromagnetic (HIFEM) technology to stimulate deep pelvic floor muscles — the same ones responsible for bladder control, posture, and sexual function.",
          "As you simply sit, the chair emits gentle electromagnetic pulses that trigger thousands of powerful contractions — far beyond what’s possible through voluntary exercise.",
          "These deep contractions retrain, tone, and restore your pelvic muscles, improving strength, circulation, and control with every session."
        ]
      }
    ],
    faqTitle: "Everything you need to know about EMSella",
    faqs: [
      {
        q: "Who is Emsella suitable for?",
        a: "Emsella is appropriate for both men and women who experience urinary incontinence, wake frequently at night to urinate, notice leakage when coughing, sneezing, or laughing, have decreased sexual sensation or satisfaction, or want to strengthen pelvic floor muscles.",
        details: [
          "Emsella is appropriate for both men and women who:",
          {
            type: "list",
            items: [
              "Experience urinary incontinence, including stress, urge, or mixed incontinence.",
              "Wake frequently at night to urinate.",
              "Notice leakage when coughing, sneezing, or laughing.",
              "Have decreased sexual sensation or satisfaction.",
              "Want to strengthen pelvic floor muscles due to aging, childbirth, or sedentary lifestyle.",
              "Are dealing with erectile dysfunction related to pelvic floor weakness."
            ]
          }
        ]
      },
      {
        q: "What are the contraindications for Emsella?",
        a: "Emsella is not suitable for individuals who have a pacemaker, defibrillator, or other implanted electronic device, are pregnant or have given birth within the last 6 weeks, have metal implants in or near the treatment area, or have active pelvic infections, tumors, or recent pelvic surgery.",
        details: [
          "Emsella is not suitable for individuals who:",
          {
            type: "list",
            items: [
              "Have a pacemaker, defibrillator, or other implanted electronic device.",
              "Are pregnant or have given birth within the last 6 weeks.",
              "Have metal implants in or near the treatment area, such as hip replacements.",
              "Have active pelvic infections, tumors, or recent pelvic surgery."
            ]
          }
        ]
      },
      {
        q: "Is the treatment painful?",
        a: "No. Emsella is a completely non-invasive and pain-free procedure. Most patients describe the sensation as a strong but comfortable muscle contraction, along with a mild tingling feeling.",
        details: [
          "No. Emsella is a completely non-invasive and pain-free procedure.",
          "Most patients describe the sensation as a strong but comfortable muscle contraction, along with a mild tingling feeling. There is no recovery time needed."
        ]
      },
      {
        q: "How many sessions will I need?",
        a: "Most patients undergo six sessions, typically spaced 5-10 days apart. Depending on your specific condition and goals, your practitioner may tailor a plan for best results.",
        details: [
          "Most patients undergo six sessions, typically spaced 5-10 days apart.",
          "Depending on your specific condition and goals, your practitioner may tailor a plan for best results."
        ]
      },
      {
        q: "How long do the results last?",
        a: "Results can last several months, depending on individual health, lifestyle, and the severity of the condition being treated. Periodic maintenance sessions are often recommended to preserve results over the long term.",
        details: [
          "Results can last several months, depending on individual health, lifestyle, and the severity of the condition being treated.",
          "Periodic maintenance sessions are often recommended to preserve results over the long term."
        ]
      },
      {
        q: "Is Emsella safe?",
        a: "Yes. Emsella is FDA-cleared and CE-marked for pelvic floor therapy. It has a strong safety profile, with no significant downtime or adverse side effects reported in most patients.",
        details: [
          "Yes. Emsella is FDA-cleared and CE-marked for pelvic floor therapy.",
          "It has a strong safety profile, with no significant downtime or adverse side effects reported in most patients."
        ]
      },
      {
        q: "How soon will I see results?",
        a: "Some patients notice improvements after just one session, though optimal results are typically seen after 3 to 6 treatments. Continued improvement may be experienced for weeks following the final session.",
        details: [
          "Some patients notice improvements after just one session, though optimal results are typically seen after 3 to 6 treatments.",
          "Continued improvement may be experienced for weeks following the final session."
        ]
      },
      {
        q: "Does it really work?",
        a: "Yes. Clinical studies and real-world patient feedback show significant improvements in urinary control and pelvic floor strength. Many patients report noticeable changes after just a few sessions, with results continuing to improve over time.",
        details: [
          "Yes. Clinical studies and real-world patient feedback show significant improvements in urinary control and pelvic floor strength. Many patients report noticeable changes after just a few sessions, with results continuing to improve over time.",
          "Below are some studies that evidence how it can improve urinary and sexual function in men and women:",
          {
            type: "section",
            title: "Urinary Incontinence:",
            items: [
              "Safety and Efficacy of a Non-Invasive High-Intensity Focused Electromagnetic Field (HIFEM) Device for Treatment of Urinary Incontinence and Enhancement of Quality of Life.",
              "HIFEM Technology Can Improve Quality of Life of Incontinent Patients.",
              "A Comparative Study on the Effects of High-Intensity Focused Electromagnetic Technology and Electrostimulation for the Treatment of Pelvic Floor Muscles and Urinary Incontinence in Parous Women."
            ]
          },
          {
            type: "section",
            title: "Urinary function and sexual dysfunction in men:",
            items: [
              "Improving Male Pelvic Health Efficacy of HIFEM Muscle Stimulation for Urinary Function and Sexual Dysfunction in Men."
            ]
          },
          "Please note that while there is clinical evidence, results do vary from person to person."
        ]
      }
    ]
  },
  {
    slug: "emsculpt-aesthetic",
    path: "/emsculpt-neo-build-muscle-burn-fat/",
    metaTitle: "EMSculpt NEO London | Build Muscle & Burn Fat | SculptMD",
    title: "EMSculpt NEO — Build Muscle & Burn Fat",
    subtitle: "Burn Fat. Sculpt Up.",
    price: "£199 per session",
    note: "No package required",
    imageLabel: "Legs condition before and after treatment from NEO Aesthetic",
    imageSrc: media.emsculptAesthetic,
    intro: [
      "This cutting-edge procedure merges High-Intensity Focused Electromagnetic (HIFEM+) energy with RadioFrequency (RF) heating to simultaneously build muscle and reduce fat. In just one 30-minute session, your muscles undergo supramaximal contractions while fat cells are heated to trigger natural elimination — all non-invasively and with minimal discomfort.",
      "Powerful, safe, and clinically proven. EMSCULPT NEO is FDA-cleared and suitable for a wide range of body types. Clinical studies show up to 30% fat reduction and 25% muscle growth in treated areas after a typical course of treatments. The perfect choice for those who want a firm, sculpted physique without surgery or downtime."
    ],
    stats: ["-30% LESS FAT", "1 free session after 5 visits", "+25% MORE MUSCLE", "UNBEATABLE PRICES IN LIVERPOOL ST"],
    featureTitle: "EMSCULPT Neo Aesthetic London",
    featureText: "Which areas does EMSCULPT Neo help tone and sculpt?",
    features: ["Abdomen", "Buttocks (Glutes)", "Calves", "Flanks (Love Handles)", "Arms (Biceps & Triceps)", "Thighs (Quadriceps, Thigh-gap, Saddlebags, Hamstrings)"],
    sections: [
      {
        title: "How Does EMSCULPT NEO Work?",
        text: [
          "EMSCULPT NEO combines two clinically proven technologies — Radiofrequency (RF) and High-Intensity Focused Electromagnetic (HIFEM+) energy — to deliver transformative body-sculpting results in just one 30-minute session.",
          "The RF energy gently heats the fat layer, raising its temperature to the point where fat cells are permanently damaged and naturally eliminated by the body. At the same time, HIFEM+ energy triggers deep, supramaximal muscle contractions — far more intense than what can be achieved through regular exercise."
        ]
      },
      {
        title: "Experience the Power of 10,000 Crunches in One Session",
        text: [
          "Discover how EMSCULPT NEO redefines body sculpting.",
          "Each 30-minute session delivers the equivalent of 10,000 crunches or squats, activating up to 100% of your muscle potential — far beyond what’s possible during a traditional workout.",
          "Using advanced HIFEM+ and RadioFrequency technologies, the treatment simultaneously builds muscle and burns fat, reshaping your physique safely and effectively. No needles, no recovery time — just clinically proven, visible results."
        ]
      }
    ],
    faqTitle: "Everything you need to know about EMSculpt NEO",
    faqs: [
      {
        q: "Who is a good candidate for EMSCULPT NEO?",
        a: "EMSCULPT is perfect for those who are close to their ideal weight but want more definition and tone, have stubborn fat areas that have not responded to diet and exercise, or want a non-surgical solution for body sculpting in London.",
        details: [
          "EMSCULPT is perfect for those who:",
          {
            type: "list",
            items: [
              "Are close to their ideal weight but want more definition and tone.",
              "Have stubborn fat areas that have not responded to diet and exercise.",
              "Want a non-surgical solution for body sculpting in London.",
              "Are looking to strengthen core muscles or glutes for athletic performance or post-pregnancy recovery."
            ]
          },
          "It is not intended for significant weight loss, but for toning and shaping."
        ]
      },
      {
        q: "How to prepare for your session?",
        a: "It is quick, comfortable, and requires minimal prep. Stay hydrated, shave any thick hair in the treatment area, wear comfortable clothing, and complete your consent form before attending.",
        details: [
          "It is quick, comfortable, and requires minimal prep. Here is what you need to know:",
          {
            type: "section",
            title: "Before Your Appointment",
            items: [
              "Stay well-hydrated: drink plenty of water the day before and on the day of your treatment to support fat metabolism and muscle stimulation.",
              "Shave any thick hair: if you have thick hair in the treatment area, it needs to be shaved so the applicators have good contact with the skin.",
              "Wear comfortable, loose clothing: the treatment area needs to be exposed so the paddles can be applied effectively.",
              "Medical considerations: check the contraindications before booking and complete your consent form prior to attending your appointment."
            ]
          }
        ]
      },
      {
        q: "Is EmsculptNEO painful?",
        a: "No. EMSCULPT is not painful. You will feel powerful muscle contractions during the session. Most patients describe it as intense but tolerable.",
        details: [
          "No. EMSCULPT is not painful. You will feel powerful muscle contractions during the session.",
          "Most patients describe it as intense but tolerable, like a workout, but while lying down and fully relaxed.",
          "There may be mild soreness afterward, similar to delayed-onset muscle soreness after exercise."
        ]
      },
      {
        q: "How many sessions will I need?",
        a: "A typical course involves 4 sessions spaced 5-10 days apart. Best results are usually seen around 3 months following treatment.",
        details: [
          "A typical course involves 4 sessions spaced 5-10 days apart.",
          "We tend to see best results 3 months following treatment.",
          "For best results, maintain a healthy lifestyle with a balanced diet and regular activity for long-lasting results.",
          "Hydration and consistency are key."
        ]
      },
      {
        q: "When will I see results?",
        a: "Many begin to notice improved muscle tone and reduced fat after the first couple sessions, with continued improvement over the following weeks.",
        details: [
          "Many begin to notice improved muscle tone and reduced fat after the first couple sessions, with continued improvement over the following weeks.",
          "Peak results are usually seen 3 months after the final session and may continue to develop for several months."
        ]
      },
      {
        q: "How long do the results last?",
        a: "With a healthy lifestyle, results can last 6 months or more. Periodic maintenance sessions are recommended to preserve muscle tone and fat reduction.",
        details: [
          "With a healthy lifestyle, results can last 6 months or more.",
          "Periodic maintenance sessions are recommended to preserve muscle tone and fat reduction, especially if physical activity levels vary."
        ]
      },
      {
        q: "What are the contraindications for Emsculpt NEO?",
        a: `EmsculptNEO is not recommended for those with: ${sharedEmsculptContraindications.join(", ")}.`,
        details: [
          "Emsculpt Neo is safe for most people, but there are some important contraindications and medical conditions that may prevent you from having treatment.",
          "EmsculptNEO is not recommended for those who have:",
          {
            type: "section",
            title: "Absolute Contraindications (Treatment not allowed)",
            items: [
              "Pregnancy, breastfeeding, or less than 6 weeks postpartum.",
              "Metal implants in or near the treatment area, such as metal rods, plates, screws, or joint replacements.",
              "Electronic implants such as pacemakers, defibrillators, neurostimulators, cochlear implants, or drug pumps.",
              "Active cancer.",
              "Heart conditions.",
              "Open wounds or skin infections in the treatment area.",
              "Epilepsy.",
              "Graves disease.",
              "Severe varicose veins or vascular conditions in the treatment area.",
              "Less than 3 months post-surgery.",
              "Hemorrhagic or bleeding conditions.",
              "Contagious skin disease over the treatment area.",
              "Copper coil."
            ]
          },
          {
            type: "section",
            title: "Relative Contraindications (treatment may be allowed)",
            items: [
              "Recent surgery in the treatment area. This will require a letter from a medical professional confirming you are safe to undergo treatment.",
              "Recent cancer treatment. This will require a letter from a medical professional confirming you are safe to undergo treatment.",
              "Menstruation, which can increase sensitivity or bloating when treating the abdomen.",
              "BMI over 35, as results may be less effective and other treatments may be more appropriate."
            ]
          }
        ]
      },
      {
        q: "Can emsculptNEO replace exercise?",
        a: "EmsculptNEO is not a replacement for exercise but can complement it by accelerating results and targeting muscles that are difficult to isolate.",
        details: [
          "EmsculptNEO is not a replacement for exercise but can complement it by accelerating results and targeting muscles that are difficult to isolate.",
          "It is particularly effective for people who want to enhance their fitness routine or are recovering from an injury or surgery."
        ]
      },
      {
        q: "Is there any downtime?",
        a: "No. There is no recovery time. You can return to your normal daily activities immediately after treatment.",
        details: [
          "No. There is no recovery time.",
          "You can return to your normal daily activities immediately after treatment, and no one will be able to tell that you had the treatment."
        ]
      },
      {
        q: "Does EmsculptNEO really work?",
        a: "Yes. Studies show that EmsculptNEO can help increase muscle and reduce fat, although results vary from person to person.",
        details: [
          "Below are studies that evidence how it can increase muscle and reduce fat.",
          {
            type: "list",
            items: [
              "Radiofrequency heating plus electromagnetic stimulation reduces belly fat and increases muscle.",
              "Retrospective analysis of high-intensity focused electromagnetic procedure synchronized with radiofrequency energy for visceral fat reduction."
            ]
          },
          "While there is emerging evidence of its benefits, every body is different and results do vary."
        ]
      },
      {
        q: "What is the difference between Emsculpt and EmsculptNEO",
        a: "Both are non-invasive body contouring treatments, but Emsculpt NEO combines fat reduction and muscle building, while Emsculpt uses HIFEM technology only.",
        details: [
          "Both Emsculpt and Emsculpt Neo are non-invasive body contouring treatments that build muscle and improve body shape, but there are key differences in technology and results:",
          {
            type: "section",
            title: "Emsculpt Neo = Fat Reduction + Muscle Building",
            items: [
              "Combines radiofrequency (RF) and high-intensity electromagnetic energy (HIFEM) in one session.",
              "RF heats the fat to trigger apoptosis, or fat cell death.",
              "HIFEM contracts muscles at a supramaximal level, far beyond what you can achieve in a workout.",
              "Treats more body types, including those with higher BMI up to 35.",
              "Results can include up to 30% fat reduction and up to 25% muscle increase."
            ]
          },
          "Emsculpt uses HIFEM technology only and no RF, so it offers no fat reduction."
        ]
      },
      {
        q: "How do I purchase the 6-session package?",
        a: "Our 6-for-5 package is available as a membership option through our booking system.",
        details: [
          "Our 6-for-5 package is available as a membership option through our booking system.",
          "To purchase:",
          {
            type: "ordered",
            items: [
              "Click Book Now.",
              "Select Membership.",
              "Choose the Emsculpt NEO course of 6 sessions.",
              "Complete checkout.",
              "Book your sessions using your membership credits."
            ]
          },
          "If you have any difficulty finding it, please message us."
        ]
      }
    ],
    oldFaqs: [
      {
        q: "Who is a good candidate for EMSCULPT NEO?",
        a: "EMSCULPT is perfect for those who are close to their ideal weight but want more definition and tone, have stubborn fat areas that haven’t responded to diet and exercise, or want a non-surgical solution for body sculpting in London."
      },
      {
        q: "How to prepare for your session?",
        a: "Stay well-hydrated, shave any thick hair in the treatment area, wear comfortable loose clothing, and complete your consent form prior to attending your appointment."
      },
      {
        q: "Is EmsculptNEO painful?",
        a: "No. EMSCULPT is not painful. You’ll feel powerful muscle contractions during the session. Most patients describe it as intense but tolerable—like a workout, but while lying down and fully relaxed."
      },
      {
        q: "How many sessions will I need?",
        a: "A typical course involves 4 sessions spaced 5–10 days apart. We tend to see best results 3 months following treatment."
      },
      {
        q: "What are the contraindications for Emsculpt NEO?",
        a: `EmsculptNEO is not recommended for those with: ${sharedEmsculptContraindications.join(", ")}.`
      },
      {
        q: "How do I purchase the 6-session package?",
        a: "Our 6-for-5 package is available as a membership option through our booking system. Click “Book Now”, select Membership, choose the Emsculpt N EO course of 6 sessions, complete checkout, and then book your sessions using your membership credits."
      }
    ],
    results: [
      {
        label: "Emsculpt Neo - Abdomen",
        beforeSrc: media.resultAbdomenSideBefore,
        afterSrc: media.resultAbdomenSideAfter,
        note: "Taken 3 months after the last treatment"
      },
      {
        label: "Emsculpt Neo - Abdomen",
        beforeSrc: media.resultAbdomenFrontBefore,
        afterSrc: media.resultAbdomenFrontAfter,
        note: "Immediately taken after the last treatment"
      },
      {
        label: "Emsculpt Neo - Arms",
        beforeSrc: media.resultArmsBefore,
        afterSrc: media.resultArmsAfter,
        note: "Immediately taken after the last treatment"
      },
      {
        label: "Emsculpt Neo - Arms",
        beforeSrc: media.resultGlutesBefore,
        afterSrc: media.resultGlutesAfter,
        note: "Taken 3 months after the last treatment"
      },
      {
        label: "Emsculpt Neo - Lateral Abdomen",
        beforeSrc: "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1097.webp",
        afterSrc: "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1096.webp",
        note: "Taken immediately after the last treatment"
      },
      {
        label: "Emsculpt Neo - Inner Thighs",
        beforeSrc: "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1093-3.webp",
        afterSrc: "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1092-2.webp",
        note: "Taken 1 month after the last treatment"
      },
      {
        label: "Emsculpt Neo - Outer Thighs",
        beforeSrc: "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1093-1-1.webp",
        afterSrc: "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1094-1.webp",
        note: "Taken 12 months after one treatment"
      },
      {
        label: "Emsculpt Neo - Arms",
        beforeSrc: "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1092-7.webp",
        afterSrc: "https://sculptmd.co.uk/wp-content/uploads/2025/10/Group-1093-9.webp",
        note: "Taken 3 months after the last treatment"
      }
    ]
  },
  {
    slug: "emsculpt-functional",
    path: "/emsculpt-neo-pain-relief-posture-support/",
    metaTitle: "EMSCULPT NEO | Pain Relief & Posture Support",
    title: "EMSculpt NEO — Pain Relief & Posture Support",
    subtitle: "Restore strength. Regain control",
    price: "£199 per session",
    note: "No package required",
    imageLabel: "EMSculpt NEO Pain Relief and Posture Support",
    imageSrc: media.emsculptFunctional,
    intro: [
      "Prolonged sitting, stress, and lack of movement can weaken your core, glutes, and back muscles — leading to discomfort, poor posture, and even chronic pain. Over time, these imbalances affect not only how you look but also how you move and feel.",
      "EMSculpt NEO combines high-intensity electromagnetic energy (HIFEM+) and radiofrequency heating to deliver the ultimate non-invasive muscle therapy. The treatment triggers deep supramaximal muscle contractions — something impossible to achieve during regular workouts — while simultaneously increasing circulation and gently warming the tissues.",
      "The result: stronger, more supportive muscles that relieve strain from your spine and joints, improve posture, and restore pain-free mobility."
    ],
    stats: ["+29% MUSCLE STRENGTH", "1 free session after 5 visits", "-87% DISCOMFORT", "+83% RANGE OF MOTION"],
    featureTitle: "Personalised Muscle Therapy for Every Body",
    featureText:
      "Clinically proven to enhance strength, mobility, and recovery — no matter your age, activity level, or lifestyle.",
    features: [
      "Everyday Aches & Stiffness",
      "Post-Injury, Post-Surgery Recovery",
      "Active Older Adults",
      "Busy Professionals",
      "New or Experienced Mums",
      "Recreational Athletes"
    ],
    sections: [
      {
        title: "EMSCULPT Neo Emerging Clinical Research & Positive Client Feedback",
        text: [
          "Real results. Proven strength. Total body benefits.",
          "Clinical studies and real-world results consistently show that EMSculpt NEO goes beyond aesthetics — improving strength, mobility, and pain relief across multiple areas of the body.",
          "Book online today and experience a tailored, doctor-led session with no hidden fees or packages — pay-as-you-go."
        ],
        items: ["Back", "Elbow", "Arms", "Wrist & Forearm", "Hip", "Abdomen", "Thighs", "Knee", "Calves", "Ankles"]
      },
      {
        title: "The Muscle Curve of Aging",
        text: [
          "Stay Strong. Stay Mobile. Stay You.",
          "As we age, we naturally begin to lose muscle mass — a process known as sarcopenia.",
          "But you can redefine the aging curve with Functional EMSculpt NEO — a clinically advanced, non-invasive treatment designed to rebuild strength from the inside out."
        ],
        items: [
          "Promotes New Muscle Fibre Growth",
          "Enhances Core Stability, Posture & Strength",
          "Supports Longevity in Mobility & Independence"
        ]
      },
      {
        title: "How EMSculpt NEO Restores Strength & Relieves Pain",
        text: [
          "EMSculpt NEO combines two clinically proven technologies — Radiofrequency (RF) and High-Intensity Focused Electromagnetic (HIFEM+) energy — to restore strength, improve posture, and relieve pain.",
          "RF energy gently warms the tissues, increasing circulation, flexibility, and easing tension — particularly in the lower back, shoulders, and hips.",
          "Meanwhile, HIFEM+ energy triggers thousands of deep muscle contractions, activating and strengthening core and stabilising muscles beyond what’s possible through exercise alone."
        ]
      }
    ],
    faqTitle: "Everything you need to know about EMSculpt NEO",
    faqs: [
      {
        q: "How to prepare for your session?",
        a: "Stay well-hydrated, shave any thick hair in the treatment area, wear comfortable loose clothing, and complete your consent form prior to attending your appointment."
      },
      {
        q: "How does this differ to EmsculptNEO for body sculpting?",
        a: "Functional EMSculpt NEO uses shorter pulse duration, high frequency stimulation, and low intensity stimulation to support controlled muscle stimulation, nerve modulation, and delicate stimulation of weak, atrophied or injured muscles."
      },
      {
        q: "How many sessions will I need?",
        a: "A typical course involves 4 sessions spaced 5–10 days apart. We tend to see best results 3 months following treatment."
      },
      {
        q: "When will I see results?",
        a: "Some patients notice improved activation, posture, or comfort after the first few sessions, with continued improvement as the treatment course progresses."
      },
      {
        q: "How long do the results last?",
        a: "Results vary depending on your strength, mobility, lifestyle, and treatment goals. Maintenance sessions may be recommended to help preserve muscle strength and comfort."
      },
      {
        q: "What are the contraindications for EmsculptNEO?",
        a: `EmsculptNEO is not recommended for those with: ${sharedEmsculptContraindications.join(", ")}.`
      },
      {
        q: "Can this replace physio?",
        a: "No, this treatment is not a replacement for physiotherapy or rehabilitation."
      },
      {
        q: "Is there any downtime",
        a: "No. EmsculptNEO is completely non-invasive, and there is no recovery time. You can return to your normal daily activities immediately after treatment. Perfect to squeeze into your lunchbreak."
      },
      {
        q: "Does EmsculptNEO really work?",
        a: "Yes. Functional EMSculpt NEO uses clinically proven HIFEM+ and RF technologies to stimulate deep muscle contractions, support muscle strength, and improve comfort and mobility. Results vary from person to person."
      }
    ]
  }
];

export const resultGallery = [
  {
    label: "Emsculpt Neo - Abdomen",
    beforeSrc: media.resultAbdomenSideBefore,
    afterSrc: media.resultAbdomenSideAfter,
    note: "Taken 3 months after the last treatment"
  },
  {
    label: "Emsculpt Neo - Abdomen",
    beforeSrc: media.resultAbdomenFrontBefore,
    afterSrc: media.resultAbdomenFrontAfter,
    note: "Immediately taken after the last treatment"
  },
  {
    label: "Emsculpt Neo - Arms",
    beforeSrc: media.resultArmsBefore,
    afterSrc: media.resultArmsAfter,
    note: "Immediately taken after the last treatment"
  },
  {
    label: "Emsculpt Neo - Arms",
    beforeSrc: media.resultGlutesBefore,
    afterSrc: media.resultGlutesAfter,
    note: "Taken 3 months after the last treatment"
  },
  {
    label: "Sofwave - Neck",
    beforeSrc: media.resultSofwaveNeckBefore,
    afterSrc: media.resultSofwaveNeckAfter,
    note: "Taken 3 months after one treatment"
  },
  {
    label: "Sofwave - Acne Scars",
    beforeSrc: media.resultSofwaveAcneBefore,
    afterSrc: media.resultSofwaveAcneAfter,
    note: "Taken 3 months after one treatment"
  },
  {
    label: "Sofwave - Full Face and Neck",
    beforeSrc: media.resultSofwaveFullFaceBefore,
    afterSrc: media.resultSofwaveFullFaceAfter,
    note: "Taken 12 months after one treatment"
  },
  {
    label: "Sofwave-Neck and Chin",
    beforeSrc: media.resultSofwaveNeckChinBefore,
    afterSrc: media.resultSofwaveNeckChinAfter,
    note: "Taken after one treatment"
  }
];
