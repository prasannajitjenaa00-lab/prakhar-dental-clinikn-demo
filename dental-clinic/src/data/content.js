import {
  Sparkles, ShieldCheck, Wallet, Award, Syringe, Siren, HeartHandshake, ThumbsUp,
  Smile, Activity, ScanLine, Gem, Wrench, Baby, Brush, Drill, ScanFace, Stethoscope,
  Calendar, MapPin, Phone, Mail, Clock, Wind, HardDrive, MonitorSmartphone
} from "lucide-react";

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Treatments", href: "#treatments" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const TRUST_BADGES = [
  { label: "5.0 Google Rating", icon: "star" },
  { label: "145+ Happy Patients", icon: "smile" },
  { label: "15+ Years Experience", icon: "award" },
  { label: "Advanced Equipment", icon: "scan" },
  { label: "Same Day Appointment", icon: "calendar" },
];

export const FLOATING_CARDS = [
  { icon: Award, title: "15+ Years", subtitle: "Experience" },
  { icon: Smile, title: "145+", subtitle: "Happy Patients" },
  { icon: Sparkles, title: "5.0 Rating", subtitle: "on Google" },
  { icon: Calendar, title: "Easy Booking", subtitle: "Same-day slots" },
];

export const WHY_CHOOSE_US = [
  { icon: Syringe, title: "Pain-Free Treatment", desc: "Gentle techniques and modern anaesthesia for a comfortable visit." },
  { icon: ScanLine, title: "Latest Technology", desc: "Digital X-rays and laser dentistry for precise, faster care." },
  { icon: Wallet, title: "Affordable Pricing", desc: "Transparent, honest pricing with no hidden costs." },
  { icon: Award, title: "Experienced Doctor", desc: "15+ years of trusted clinical expertise." },
  { icon: ShieldCheck, title: "Sterilised Equipment", desc: "Strict sterilisation protocols for total safety." },
  { icon: Siren, title: "Emergency Care", desc: "Prompt attention when you need it most." },
  { icon: HeartHandshake, title: "Friendly Staff", desc: "A warm, welcoming team at every step." },
  { icon: ThumbsUp, title: "100% Satisfaction", desc: "Patient-first care your smile can rely on." },
];

export const TREATMENTS = [
  { icon: Drill, title: "Dental Implants", desc: "Permanent, natural-looking replacements for missing teeth." },
  { icon: Activity, title: "Root Canal", desc: "Painless, precise root canal therapy to save your tooth." },
  { icon: ScanFace, title: "Braces", desc: "Modern orthodontics for a perfectly aligned smile." },
  { icon: Sparkles, title: "Teeth Whitening", desc: "Safe, effective brightening for a radiant smile." },
  { icon: Wrench, title: "Dental Filling", desc: "Durable, tooth-coloured fillings that last." },
  { icon: Gem, title: "Smile Makeover", desc: "A complete, customised transformation of your smile." },
  { icon: Stethoscope, title: "Wisdom Tooth Removal", desc: "Safe, comfortable extraction with fast recovery." },
  { icon: Baby, title: "Kids Dentistry", desc: "Gentle, friendly dental care for little smiles." },
  { icon: Smile, title: "Cosmetic Dentistry", desc: "Veneers and contouring for a flawless finish." },
  { icon: Brush, title: "Dental Cleaning", desc: "Thorough cleaning for lasting oral health." },
];

export const GALLERY_ITEMS = [
  { label: "Smile Makeover", tag: "Cosmetic" },
  { label: "Teeth Whitening", tag: "Whitening" },
  { label: "Dental Implants", tag: "Implants" },
  { label: "Braces Journey", tag: "Orthodontics" },
  { label: "Veneers", tag: "Cosmetic" },
  { label: "Full Mouth Rehab", tag: "Restorative" },
];

export const REVIEWS = [
  { name: "Ananya Mishra", initials: "AM", rating: 5, review: "Absolutely painless root canal treatment. Dr. Prakhar and the team made me feel at ease from the first visit." },
  { name: "Rohit Sahoo", initials: "RS", rating: 5, review: "Best dental clinic in Bhubaneswar. The clinic is spotless and the staff explain every step clearly." },
  { name: "Priya Nayak", initials: "PN", rating: 5, review: "Got my smile makeover done here — the results are beyond what I imagined. Highly recommend!" },
  { name: "Debasish Patra", initials: "DP", rating: 5, review: "Same-day appointment for a dental emergency and the care was outstanding. Truly grateful." },
  { name: "Swagatika Behera", initials: "SB", rating: 5, review: "My kids actually look forward to their dental visits now. Gentle and patient with children." },
  { name: "Amit Rout", initials: "AR", rating: 5, review: "Transparent pricing, modern equipment, and a doctor who genuinely listens. Five stars well earned." },
];

export const STATS = [
  { value: 15, suffix: "+", label: "Years Experience" },
  { value: 145, suffix: "+", label: "Happy Patients" },
  { value: 5000, suffix: "+", label: "Treatments Completed" },
  { value: 100, suffix: "%", label: "Patient Satisfaction" },
];

export const FACILITIES = [
  { icon: ScanLine, title: "Digital X-Ray", desc: "Low-radiation, instant digital imaging." },
  { icon: MonitorSmartphone, title: "Advanced Chair", desc: "Ergonomic, fully digital treatment chairs." },
  { icon: Sparkles, title: "Laser Dentistry", desc: "Precise, minimally invasive laser procedures." },
  { icon: Wind, title: "Air-Conditioned Clinic", desc: "A calm, comfortable clinic environment." },
  { icon: HardDrive, title: "Digital Records", desc: "Secure, paperless patient record-keeping." },
  { icon: Siren, title: "Emergency Support", desc: "Round-the-clock guidance for urgent care." },
];

export const JOURNEY = [
  { step: 1, title: "Book Appointment", desc: "Choose a convenient date and time online." },
  { step: 2, title: "Consultation", desc: "Discuss your concerns with Dr. Prakhar." },
  { step: 3, title: "Diagnosis", desc: "Digital imaging for an accurate diagnosis." },
  { step: 4, title: "Treatment", desc: "Comfortable, precise, pain-free treatment." },
  { step: 5, title: "Healthy Smile", desc: "Walk out with a confident, healthy smile." },
];

export const FAQS = [
  { q: "Is the treatment painful?", a: "Most treatments at our clinic are virtually painless. We use modern anaesthesia techniques and gentle methods to ensure your comfort throughout." },
  { q: "Do you accept walk-in patients?", a: "We recommend booking an appointment for a shorter wait time, but we do our best to accommodate walk-ins and same-day emergencies whenever possible." },
  { q: "What are your clinic hours?", a: "We're open Monday to Saturday, 9:00 AM to 8:00 PM, and Sunday by appointment for emergencies only." },
  { q: "Do you treat children?", a: "Yes, we offer gentle, friendly kids' dentistry designed to make young patients feel safe and comfortable." },
  { q: "Is emergency dental care available?", a: "Yes, we offer same-day emergency appointments for urgent dental issues — just call or WhatsApp us directly." },
  { q: "What payment options do you accept?", a: "We accept cash, all major cards, UPI, and offer instalment options for larger treatment plans." },
];

export const CLINIC = {
  name: "Prakhar Pragya Dental Clinic",
  doctor: "Dr. Rahul Kumar, MDS Orthodontics",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  email: "care@prakharpragyadental.in",
  address: "Mishra market, Canara Bank ke niche, Near Canara Bank, Lakhisarai, Bihar 811311",
  hours: "Mon – Sat: 9:00 AM – 8:00 PM · Sun: Emergency only",
};

export const TREATMENT_OPTIONS = TREATMENTS.map((t) => t.title);
