export const COMPANY = {
  name: "M/S Maa Kamakhya Trader's",
  shortName: "M/S Maa Kamakhya Trader's",
  tagline: "Government Empanelled Civil Contractor",
  services: "Repair • Renovation • Maintenance • Civil Construction • Tiles Installation",
  phone: "+91 6206311482",
  phoneRaw: "916206311482",
  email: "msmaakamakhayatraders@gmail.com",
  address: {
    line1: "Sagar Pokhara, Ujjain Tola",
    line2: "Ward No. 23, Bettiah",
    line3: "West Champaran, Bihar — 845438",
    city: "Bettiah",
    state: "Bihar",
    pin: "845438",
    country: "IN",
  },
  social: {
    instagram: "https://www.instagram.com/maakamakhyatradersofficial",
    facebook: "https://facebook.com",
  },
  siteUrl: "https://maakamakhyatraders.in",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Gallery", href: "#gallery" },
  { label: "Clients", href: "#clients" },
  { label: "Contact", href: "#contact" },
] as const;

export const STATS = [
  { value: 25, suffix: "+", label: "Projects Completed" },
  { value: 10, suffix: "+", label: "Government Projects" },
  { value: 5, suffix: "+", label: "Years Experience" },
  { value: 100, suffix: "%", label: "Quality Commitment" },
] as const;

export const WHY_CHOOSE_US = [
  { icon: "ShieldCheck", title: "Government Empanelled", text: "Registered and empanelled to execute public infrastructure works." },
  { icon: "HardHat", title: "Experienced Engineers", text: "Qualified civil engineers supervise every stage on site." },
  { icon: "Package", title: "Quality Materials", text: "Branded, specification-grade materials on every project." },
  { icon: "Users", title: "Skilled Workforce", text: "Trained masons, painters and finishers with proven output." },
  { icon: "Clock", title: "Timely Delivery", text: "Milestone-driven scheduling and on-time handover." },
  { icon: "Hammer", title: "Safety First", text: "Site safety protocols followed on all active works." },
  { icon: "ReceiptText", title: "Transparent Pricing", text: "Clear measurement-based billing with no hidden costs." },
  { icon: "Landmark", title: "Trusted by Government", text: "Preferred partner for state educational infrastructure." },
] as const;

export const PROCESS_STEPS = [
  { icon: "ClipboardList", title: "Inspection", text: "Site survey and condition assessment." },
  { icon: "PencilRuler", title: "Planning", text: "Scope, estimate and work schedule." },
  { icon: "Hammer", title: "Execution", text: "Skilled execution under supervision." },
  { icon: "BadgeCheck", title: "Quality Check", text: "Measurement and quality inspection." },
  { icon: "PackageCheck", title: "Delivery", text: "Clean handover and sign-off." },
] as const;
