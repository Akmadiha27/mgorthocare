export const phones = {
  primaryDisplay: "+91 99635 66269",
  appointmentDisplay: "+91 90107 75377",
} as const

export const clinic = {
  name: "MG Ortho Care",
  subtitle: "Fracture & Joint Clinic",
  fullName: "MG Ortho Care Fracture & Joint Clinic",
  tagline: "Precision orthopaedic care with a patient-first approach.",
  city: "Hyderabad",
  urls: {
    website: "https://www.mgorthocare.com",
    altWebsite: "https://www.mghealthclinics.com",
  },
  email: "mgorthocare@gmail.com",
} as const

export const doctor = {
  name: "Dr. Mohd Tanzeel Munawar",
  title: "Consultant Orthopaedic Surgeon",
  credentials: ["MBBS", "M.S Ortho (Gandhi Hospital)", "FAGE (Manipal)"],
  bio: `Dr. Mohd Tanzeel Munawar is a consultant orthopaedic surgeon focused on fractures, trauma, arthroscopy, and joint replacement. His training at Gandhi Hospital and advanced education from Manipal reflect a commitment to evidence-based surgical care and meticulous follow-up.`,
  highlights: [
    "Complex trauma & fracture fixation experience",
    "Joint replacement workflows with multidisciplinary rehab focus",
    "Minimally invasive arthroscopy where clinically appropriate",
    "Clear counselling so you understand options, risks, and recovery",
  ],
  achievements: [
    "MS Orthopaedics — Gandhi Hospital, Hyderabad",
    "FAGE — Manipal (continued professional development)",
    "Regular academic updates and surgical safety protocols",
    "High-trust referral network across Hyderabad",
  ],
  certifications: [
    "MBBS",
    "MS Ortho",
    "FAGE (Manipal)",
  ],
} as const

export const specializations = [
  {
    slug: "fracture-treatment",
    name: "Fracture Treatment",
    blurb: "Structured assessment, imaging review, and fixation plans aligned to your lifestyle.",
    icon: "Bone" as const,
  },
  {
    slug: "joint-replacement",
    name: "Joint Replacement",
    blurb: "Hip and knee programmes with prehab education and staged recovery planning.",
    icon: "Activity" as const,
  },
  {
    slug: "arthroscopy",
    name: "Arthroscopy",
    blurb: "Keyhole options for selected knee and shoulder conditions when suitable.",
    icon: "Scan" as const,
  },
  {
    slug: "trauma-care",
    name: "Trauma Care",
    blurb: "Urgent evaluation pathways for accident-related injuries and polytrauma support.",
    icon: "Siren" as const,
  },
  {
    slug: "spine-surgery",
    name: "Spine Surgery",
    blurb: "Disciplined workup for degenerative and traumatic spine issues with clear indications.",
    icon: "StretchHorizontal" as const,
  },
  {
    slug: "knee-replacement",
    name: "Knee Replacement",
    blurb: "Personalised implants and protocols focused on mobility, pain control, and stability.",
    icon: "PersonStanding" as const,
  },
  {
    slug: "shoulder-replacement",
    name: "Shoulder Replacement",
    blurb: "Anatomic and reverse options discussed with realistic outcome expectations.",
    icon: "Dumbbell" as const,
  },
  {
    slug: "ligament-reconstruction",
    name: "Ligament Reconstruction",
    blurb: "ACL and complex knee ligament pathways with staged return-to-activity guidance.",
    icon: "HeartPulse" as const,
  },
] as const

export const surgeries = [
  {
    name: "Total Knee Replacement",
    description:
      "Comprehensive knee arthroplasty pathway with gait training and physiotherapy coordination.",
    duration: "Typical hospital stay varies by protocol",
    recovery: "Progressive mobilisation over weeks; plan is individualised",
  },
  {
    name: "Total Hip Replacement",
    description:
      "Hip resurfacing vs replacement discussions based on bone quality, age, and activity goals.",
    duration: "Case dependent",
    recovery: "Protected weight-bearing as advised post-op",
  },
  {
    name: "ACL Reconstruction",
    description:
      "Graft selection and tunnel placement planning with structured rehab milestones.",
    duration: "Day-care or short stay",
    recovery: "Return to sport timelines are closely monitored",
  },
  {
    name: "Shoulder Arthroscopy",
    description:
      "Rotator cuff and instability procedures when clinically indicated.",
    duration: "Usually short stay",
    recovery: "Sling protocol + guided PT",
  },
  {
    name: "Spine Decompression",
    description:
      "For selected stenosis cases after conservative trials and imaging correlation.",
    duration: "Case dependent",
    recovery: "Gradual activity ramp-up",
  },
  {
    name: "Complex Trauma Fixation",
    description:
      "Fracture reductions and internal fixation with infection-control focus.",
    duration: "Varies with injury pattern",
    recovery: "Multidisciplinary follow-up",
  },
] as const

export const treatments = [
  {
    name: "Non-surgical fracture care",
    detail: "Casting, bracing, and protected weight-bearing when surgery is not required.",
  },
  {
    name: "Injection therapies",
    detail: "Image-guided options discussed where they add value to your plan.",
  },
  {
    name: "Sports injury clinic",
    detail: "Return-to-play planning for active patients and student athletes.",
  },
  {
    name: "Arthritis management",
    detail: "Stage-appropriate medical management before surgical consideration.",
  },
  {
    name: "Post-operative rehabilitation liaison",
    detail: "Coordinated PT goals and wound surveillance for smoother recovery.",
  },
  {
    name: "Second opinion consults",
    detail: "Transparent discussion of prior reports and alternative strategies.",
  },
] as const

export const locations = [
  {
    id: "malakpet",
    label: "Head Office — Old Malakpet",
    address:
      "Shop No. 1 & 2, Opp. Sneha Chicken, Near Yashoda Hospital, MCH Colony, Race Course Road, Malakpet, Hyderabad — 500036",
    mapQuery:
      "Shop No 1&2 Malakpet near Yashoda Hospital Hyderabad",
    mapEmbedSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.78787644123!2d78.5010472!3d17.373937299999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99a652c34a77%3A0xaaf919851ce20c3a!2sMG%20ORTHO%20CARE%20FRACTURE%20AND%20JOINT%20CLINIC!5e0!3m2!1sen!2sin!4v1778148137999!5m2!1sen!2sin",
    hours: [
      "Evening OPD: 7:00 PM – 10:00 PM (Confirm on call)",
      "Tuesday & Sunday — strictly by appointment",
    ],
  },
] as const

export const testimonials = [
  {
    quote:
      "Clear explanation of my knee replacement options. Recovery was mapped week by week—no surprises.",
    name: "Patient — Malakpet",
    role: "Knee replacement",
  },
  {
    quote:
      "After my sports injury, the team focused on safe return-to-play. Felt heard at every visit.",
    name: "Patient — Hyderabad",
    role: "ACL pathway",
  },
  {
    quote:
      "Professional, calm, and precise. The trauma care coordination made a stressful week manageable.",
    name: "Family member — IC",
    role: "Complex fracture",
  },
] as const

export const faq = [
  {
    q: "Do I need a referral?",
    a: "Referrals help but are not mandatory. Bring prior X-rays/MRI on CD or phone uploads if available.",
  },
  {
    q: "How do I book an appointment?",
    a: "Use the online form, WhatsApp, or call the clinic number. Evening slots fill quickly—book early.",
  },
  {
    q: "What should I bring for the first visit?",
    a: "Valid ID, prior imaging, medication list, and any insurance card you plan to use.",
  },
  {
    q: "Is surgery decided on the first day?",
    a: "Not always. Many conditions start with examination, imaging review, and non-operative care when appropriate.",
  },
  {
    q: "Do you support emergency injuries?",
    a: "Call immediately for guidance. We will advise stabilisation and the fastest route to care.",
  },
] as const

export const stats = [
  { label: "Years focused orthopaedic practice", value: 12, suffix: "+" },
  { label: "Joint procedures supported", value: 1800, suffix: "+" },
  { label: "Trauma interventions coordinated", value: 2500, suffix: "+" },
  { label: "Patient satisfaction emphasis", value: 98, suffix: "%" },
] as const

export type GalleryItem = {
  id: string
  title: string
  caption: string
  beforeSrc: string
  afterSrc: string
}

export const gallery: GalleryItem[] = [
  {
    id: "knee-replacement",
    title: "Knee replacement — planning to mobility",
    caption: "Illustrative case gallery; individual results vary.",
    beforeSrc:
      "https://images.unsplash.com/photo-1516549655169-83c4c3c2c1c6?auto=format&fit=crop&w=1200&q=80",
    afterSrc:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "shoulder-recovery",
    title: "Shoulder programme — strength restored",
    caption: "Rehab-first messaging with surgical backup when needed.",
    beforeSrc:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
    afterSrc:
      "https://images.unsplash.com/photo-1516762689617-e1cffcef476d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "spine-care",
    title: "Spine care — disciplined workup",
    caption: "Conservative care before advanced intervention when appropriate.",
    beforeSrc:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
    afterSrc:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
  },
]

export const emergencyBlurb = {
  title: "Injury or severe pain after an accident?",
  body: "Call now for triage advice. If this is a life-threatening emergency, reach the nearest emergency department immediately.",
} as const
