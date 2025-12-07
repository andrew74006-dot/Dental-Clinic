import { 
  Stethoscope, 
  Sparkles, 
  Syringe, 
  Smile, 
  HeartPulse, 
  ShieldCheck, 
  Clock,
  MapPin,
  Phone
} from 'lucide-react';
import { Service, Testimonial, NavItem, Doctor, FaqItem } from './types';

export const CONTACT_INFO = {
  phone: "(213) 385-9710",
  email: "smile@ladentalclinic.com",
  address: "3377 Wilshire Blvd, Ste 202, Los Angeles, CA 90010",
  hours: "Mon 9am-6pm, Tue 8am-5pm",
  bookingLink: "#book",
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Membership', path: '/membership' },
  { label: 'Contact', path: '/contact' },
  { label: 'Book Now', path: '/contact', isButton: true },
];

export const SERVICES: Service[] = [
  {
    id: 'implants',
    title: 'Dental Implants',
    description: 'Permanent, natural-looking restoration for missing teeth using advanced biomimetic techniques.',
    icon: Stethoscope,
    details: ['Titanium or Zirconia options', 'Computed Tomography planning', 'Lifetime durability']
  },
  {
    id: 'cosmetic',
    title: 'Cosmetic Dentistry',
    description: 'Transform your smile with porcelain veneers, professional whitening, and full smile makeovers.',
    icon: Sparkles,
    details: ['Porcelain Veneers', 'Teeth Whitening', 'Gum Contouring']
  },
  {
    id: 'sedation',
    title: 'IV Sedation',
    description: 'Anxiety-free dentistry. Sleep comfortably through your procedures with certified sedation.',
    icon: Syringe,
    details: ['Board-certified safety', 'Complete relaxation', 'Quick recovery']
  },
  {
    id: 'invisalign',
    title: 'Invisalign',
    description: 'Clear, comfortable aligners to straighten your teeth discreetly without metal braces.',
    icon: Smile,
    details: ['3D iTero Scanning', 'Removable aligners', 'Faster than braces']
  },
  {
    id: 'restorative',
    title: 'Restorative Care',
    description: 'Biomimetic fillings, crowns, and bridges that preserve your natural tooth structure.',
    icon: HeartPulse,
    details: ['Composite fillings', 'Inlays & Onlays', 'Biomimetic approach']
  },
  {
    id: 'emergency',
    title: 'Emergency Care',
    description: 'Same-day appointments for urgent dental pain, broken teeth, or infections.',
    icon: ShieldCheck,
    details: ['Same-day appointments', 'Pain management', 'Broken tooth repair']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Jenkins",
    text: "Dr. Nasiry and her team are incredible. I had huge anxiety about the dentist, but their IV sedation made the implant procedure a breeze. I woke up with a new smile.",
    rating: 5,
    source: "Yelp"
  },
  {
    id: 2,
    name: "Michael Chen",
    text: "The biomimetic approach really matters. They saved a tooth another dentist wanted to pull. The office is modern, clean, and the staff is super friendly.",
    rating: 5,
    source: "Google"
  },
  {
    id: 3,
    name: "Jessica Alverez",
    text: "I joined their Preferred Patient Program because I don't have insurance. It pays for itself in one visit. Highly recommend for families in LA.",
    rating: 5,
    source: "Direct"
  }
];

export const DOCTORS: Doctor[] = [
  {
    name: "Dr. Arezoo Nasiry",
    role: "Co-Founder & Lead Dentist",
    bio: "With a focus on biomimetic and cosmetic dentistry, Dr. Arezoo brings years of UCLA-affiliated expertise to restore smiles while preserving natural tooth structure.",
    image: "https://picsum.photos/seed/doc1/400/500"
  },
  {
    name: "Dr. Azy Nasiry",
    role: "Co-Founder & Lead Dentist",
    bio: "Dr. Azy specializes in restorative care and patient comfort, ensuring every procedure—from fillings to implants—is performed with gentle precision.",
    image: "https://picsum.photos/seed/doc2/400/500"
  }
];

export const FAQS: FaqItem[] = [
  {
    question: "Is a dental cleaning painful?",
    answer: "Most patients feel little to no discomfort. Our hygienists are trained in gentle techniques and can use numbing gel for sensitive areas."
  },
  {
    question: "Do I need X-rays at every visit?",
    answer: "Not necessarily. We take X-rays only when clinically indicated to diagnose issues that aren't visible to the naked eye, prioritizing your safety."
  },
  {
    question: "What if I don't have dental insurance?",
    answer: "We offer a Preferred Patient Program (PPP) specifically for uninsured patients. It includes cleanings, exams, and discounts on procedures for a low annual fee."
  },
  {
    question: "Do you accept emergencies?",
    answer: "Yes, we prioritize urgent cases. Please call us at (213) 385-9710 immediately if you are experiencing severe pain or trauma."
  }
];