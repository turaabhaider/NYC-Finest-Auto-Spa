import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  ChevronDown,
  ArrowRight,
  Sparkles,
  Droplets,
  Layers,
  Shield,
  Car,
  Building2,
  Truck,
  MapPin,
  Check,
  AlertCircle,
  CheckCircle2,
  ZoomIn,
  MessageCircle,
} from "lucide-react";

const WHATSAPP_URL = "https://wa.me/16466069355";
const PHONE_HREF = "tel:+17186353627";
const INSTAGRAM_URL = "https://www.instagram.com/nycfinestautospa/";

// --- Custom Brand & Social Icons ---
const SpaEmblemLogo = ({ compact = false }: { compact?: boolean }) => (
  <a href="#home" className="flex items-center gap-3 group">
    <div className="relative w-10 h-10 rounded-full border border-[#D6B36A]/60 bg-[#171717] flex items-center justify-center group-hover:border-[#D6B36A] transition-colors">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="#D6B36A"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-5 h-5"
        aria-hidden="true"
      >
        <path d="M12 2.5L14.6 9.4L21.5 12L14.6 14.6L12 21.5L9.4 14.6L2.5 12L9.4 9.4L12 2.5Z" />
      </svg>
    </div>
    <div className="flex flex-col leading-none">
      <span
        className={`font-heading font-bold tracking-[0.22em] uppercase text-[#F8F6F0] ${
          compact ? "text-base" : "text-lg sm:text-xl"
        }`}
      >
        NYC
      </span>
      <span className="text-[9px] tracking-[0.26em] text-[#D6B36A] uppercase mt-1 font-body font-medium">
        FINEST AUTO SPA
      </span>
    </div>
  </a>
);

const InstagramIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

// --- Types ---
interface ServiceCardItem {
  number: string;
  title: string;
  description: string;
  image: string;
}

interface GalleryPhotoItem {
  id: number;
  title: string;
  category: string;
  image: string;
}

interface FaqEntry {
  question: string;
  answer: string;
}

// --- Data ---
const SERVICES: ServiceCardItem[] = [
  {
    number: "Service 01",
    title: "Exterior Hand Wash",
    description:
      "Professional hand washing to refresh your vehicle's exterior and remove everyday dirt.",
    image:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=900&q=80",
  },
  {
    number: "Service 02",
    title: "Interior Detailing",
    description:
      "Detailed cabin cleaning, including vacuuming and interior surface care.",
    image:
      "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=900&q=80",
  },
  {
    number: "Service 03",
    title: "Leather Conditioning",
    description:
      "Care for leather surfaces to help maintain a clean and refreshed interior appearance.",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
  },
  {
    number: "Service 04",
    title: "Seat & Floor Shampooing",
    description:
      "Deep cleaning treatments for vehicle seats and flooring, where available.",
    image:
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=900&q=80",
  },
  {
    number: "Service 05",
    title: "Clay Bar Treatment",
    description:
      "Paint decontamination to remove bonded surface contaminants and prepare the paint for further treatment.",
    image:
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=900&q=80",
  },
  {
    number: "Service 06",
    title: "Paint Polishing",
    description:
      "Paint enhancement and polishing to improve gloss and overall appearance.",
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=900&q=80",
  },
  {
    number: "Service 07",
    title: "Ceramic Spray Sealant",
    description:
      "An additional protective surface treatment designed to enhance shine and make maintenance easier.",
    image:
      "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=900&q=80",
  },
  {
    number: "Service 08",
    title: "Engine Bay Cleaning",
    description:
      "Careful engine compartment cleaning where appropriate.",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=80",
  },
];

const GALLERY_CATEGORIES = [
  "All",
  "Exterior Hand Wash",
  "Interior Detailing",
  "Leather Care",
  "Paint Polishing",
  "Clay Bar Treatment",
  "Engine Bay Cleaning",
  "Seat Shampooing",
];

const GALLERY_PHOTOS: GalleryPhotoItem[] = [
  {
    id: 1,
    title: "Exterior Hand Wash Showcase (Representative Image)",
    category: "Exterior Hand Wash",
    image:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 2,
    title: "Interior Detailing Cabin (Representative Image)",
    category: "Interior Detailing",
    image:
      "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 3,
    title: "Refined Leather Seating (Representative Image)",
    category: "Leather Care",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 4,
    title: "Gloss Paint Polishing (Representative Image)",
    category: "Paint Polishing",
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 5,
    title: "Surface Decontamination Prep (Representative Image)",
    category: "Clay Bar Treatment",
    image:
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 6,
    title: "Engine Compartment Care (Representative Image)",
    category: "Engine Bay Cleaning",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 7,
    title: "Upholstery & Floor Refresh (Representative Image)",
    category: "Seat Shampooing",
    image:
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=80",
  },
];

const INSTAGRAM_TILES = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=600&q=80",
    caption: "Luxury Exterior Finish",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80",
    caption: "Cabin & Leather Care",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&q=80",
    caption: "Paint Refinement Detail",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=600&q=80",
    caption: "Hydrophobic Sealant Shine",
  },
];

const FAQS: FaqEntry[] = [
  {
    question: "What areas do you serve?",
    answer:
      "NYC Finest Auto Spa provides mobile detailing across Queens, Brooklyn, and Long Island, subject to your specific address. Please note that Jersey City and Union City are outside the advertised service area.",
  },
  {
    question: "Do you offer mobile detailing?",
    answer:
      "Yes. NYC Finest Auto Spa is a mobile detailing service that comes to your location within the confirmed service area.",
  },
  {
    question: "What is included in the Gold Full Detail?",
    answer:
      "Our featured Gold Full Detail highlights interior cleaning, exterior cleaning, a complimentary engine wash, and light seat and floor shampoo. Contact us directly to confirm availability and eligibility.",
  },
  {
    question: "Does the Gold Full Detail really start at $99.99?",
    answer:
      "$99.99 is presented as the advertised starting price and is subject to confirmation. Contact our team directly to verify pricing, vehicle eligibility, and availability.",
  },
  {
    question: "Do you offer interior detailing?",
    answer:
      "Yes, we offer Interior Detailing with vacuuming and interior surface care tailored to your cabin.",
  },
  {
    question: "Can you condition leather seats?",
    answer:
      "Yes, Leather Conditioning is available to help maintain a clean and refreshed interior appearance.",
  },
  {
    question: "Do you offer seat and floor shampooing?",
    answer:
      "Yes, Seat & Floor Shampooing treatments are offered where available—reach out to confirm details for your vehicle.",
  },
  {
    question: "What is a clay bar treatment?",
    answer:
      "A clay bar treatment provides paint decontamination to remove bonded surface contaminants and prepare the paint for further treatment.",
  },
  {
    question: "Do you provide paint polishing?",
    answer:
      "Yes, Paint Polishing helps enhance paint gloss and overall appearance. Contact us directly for details on your vehicle.",
  },
  {
    question: "Do you detail commercial fleets?",
    answer:
      "Yes, we cater to commercial fleets, dealership needs, and private vehicles. Contact us directly for availability and a quote.",
  },
  {
    question: "How do I book an appointment?",
    answer:
      "You can book directly by reaching out via WhatsApp at (646) 606-9355, calling or texting (718) 635-3627, or messaging us on Instagram at @nycfinestautospa.",
  },
  {
    question: "Can I get a quote through WhatsApp?",
    answer:
      "Yes! Reach out on WhatsApp at (646) 606-9355 to share your vehicle details and service needs and discuss a quote directly with our team.",
  },
];

export function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeGalleryCat, setActiveGalleryCat] = useState("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryPhotoItem | null>(
    null
  );
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const [inquiry, setInquiry] = useState({
    fullName: "",
    phone: "",
    makeModel: "",
    vehicleType: "Sedan",
    service: "Gold Full Detail ($99.99 Starting)",
    zipCode: "",
    date: "",
    details: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [inquiryReady, setInquiryReady] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const selectServiceAndJump = (serviceName: string) => {
    setInquiry((prev) => ({ ...prev, service: serviceName }));
    setInquiryReady(false);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!inquiry.fullName.trim()) nextErrors.fullName = "Full name is required.";
    if (!inquiry.phone.trim()) nextErrors.phone = "Phone number is required.";
    if (!inquiry.makeModel.trim())
      nextErrors.makeModel = "Vehicle make & model is required.";
    if (!inquiry.zipCode.trim()) nextErrors.zipCode = "ZIP code is required.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setInquiryReady(true);
    }
  };

  const filteredGallery =
    activeGalleryCat === "All"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((item) => item.category === activeGalleryCat);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Gold Detail", href: "#gold-detail" },
    { label: "Our Work", href: "#gallery" },
    { label: "Service Areas", href: "#service-areas" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-[#080808] text-[#F8F6F0] selection:bg-[#D6B36A] selection:text-[#080808] overflow-x-clip">
      {/* 1. Sticky Navigation Bar */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b ${
          scrolled
            ? "bg-[#080808]/88 backdrop-blur-md border-[#292722] py-3.5 shadow-2xl"
            : "bg-transparent border-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
          <div className="hidden sm:block">
            <SpaEmblemLogo />
          </div>
          <div className="sm:hidden">
            <SpaEmblemLogo compact />
          </div>

          <nav className="hidden lg:flex items-center gap-7">
            {navItems.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-body text-xs uppercase tracking-[0.16em] text-[#AAA69D] hover:text-[#F8F6F0] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#D6B36A] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#D6B36A] hover:bg-[#B99551] text-[#080808] font-body text-xs font-semibold uppercase tracking-[0.16em] px-5 py-2.5 rounded-sm border border-[#D6B36A] transition-all"
            >
              Book Now
            </a>
          </div>

          <div className="flex lg:hidden items-center gap-2.5">
            <a
              href="#contact"
              className="bg-[#D6B36A] text-[#080808] font-body text-[11px] font-semibold uppercase tracking-wider px-3.5 py-2 rounded-sm"
            >
              Book Now
            </a>
            <button
              aria-label="Toggle menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#F8F6F0] hover:text-[#D6B36A] transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#111111]/95 backdrop-blur-md border-b border-[#292722] overflow-hidden"
            >
              <div className="px-6 py-6 flex flex-col gap-3">
                {navItems.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-body text-sm uppercase tracking-[0.15em] text-[#AAA69D] hover:text-[#F8F6F0] py-2 border-b border-[#292722]"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 bg-[#D6B36A] text-[#080808] text-center font-body text-xs font-semibold uppercase tracking-[0.16em] py-3.5 rounded-sm"
                >
                  Book Through WhatsApp
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1920&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/80 to-[#080808]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/55" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <p className="font-body text-xs font-semibold uppercase tracking-[0.26em] text-[#D6B36A] mb-3">
              Queens • Brooklyn • Long Island
            </p>
            <p className="font-body text-[11px] uppercase tracking-[0.22em] text-[#AAA69D] mb-6">
              Mobile Automotive Detailing • New York
            </p>

            <h1 className="font-heading font-bold uppercase text-5xl sm:text-7xl lg:text-[82px] leading-[0.98] tracking-tight text-[#F8F6F0] mb-6">
              New York's
              <br />
              Finer Side
              <br />
              Of <span className="text-[#D6B36A]">Car Care.</span>
            </h1>

            <p className="font-body text-base sm:text-lg text-[#AAA69D] max-w-xl leading-relaxed mb-9">
              Premium mobile auto detailing delivered to your location. From
              everyday cleaning to professional paint enhancement, give your
              vehicle the attention it deserves.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-9">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-[#D6B36A] hover:bg-[#B99551] text-[#080808] font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] px-8 py-4 rounded-sm transition-all"
              >
                Book Your Detail
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 bg-[#171717]/90 hover:bg-[#22201C] border border-[#292722] hover:border-[#D6B36A]/60 text-[#F8F6F0] font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] px-8 py-4 rounded-sm transition-all"
              >
                Explore Services
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-body text-xs text-[#AAA69D]">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D6B36A]" />
                Mobile convenience
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D6B36A]" />
                Interior &amp; exterior care
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D6B36A]" />
                Premium detailing treatments
              </span>
            </div>
          </motion.div>
        </div>

        <motion.a
          href="#intro"
          aria-label="Scroll to introduction"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.2 }}
          className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[#AAA69D] hover:text-[#D6B36A]"
        >
          <span className="font-body text-[10px] uppercase tracking-[0.24em]">
            Scroll
          </span>
          <ChevronDown className="w-4 h-4 text-[#D6B36A]" />
        </motion.a>
      </section>

      {/* 3. Introduction Section */}
      <section
        id="intro"
        className="py-24 bg-[#111111] border-y border-[#292722]"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-sm overflow-hidden border border-[#292722]"
          >
            <img
              src="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1000&q=80"
              alt="Luxury dark vehicle detailed by NYC Finest Auto Spa"
              loading="lazy"
              className="w-full h-[440px] object-cover hover:scale-105 transition-transform duration-700"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="w-12 h-[1px] bg-[#D6B36A] mb-5" />
            <h2 className="font-heading font-bold uppercase text-4xl sm:text-5xl text-[#F8F6F0] leading-[1.05]">
              More Than A Clean Car.
              <br />A Complete{" "}
              <span className="text-[#D6B36A]">Auto Spa</span> Experience.
            </h2>
            <p className="font-body text-sm sm:text-base text-[#AAA69D] mt-5 leading-relaxed">
              At NYC Finest Auto Spa, we believe the difference is in the
              details. We bring convenient mobile vehicle care to Queens,
              Brooklyn, and Long Island, helping drivers maintain a clean,
              refreshed, and polished vehicle.
            </p>
            <div className="w-20 h-[1px] bg-[#292722] mt-8" />
          </motion.div>
        </div>
      </section>

      {/* 4. Signature Gold Full Detail Offer */}
      <section
        id="gold-detail"
        className="py-24 bg-[#080808] relative overflow-hidden"
      >
        <div className="max-w-5xl mx-auto px-5 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-sm bg-gradient-to-b from-[#171717] to-[#111111] border border-[#D6B36A]/50 p-8 sm:p-12 lg:p-14 relative"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-[#292722]">
              <div>
                <span className="font-body text-xs font-semibold uppercase tracking-[0.24em] text-[#D6B36A]">
                  Featured Detailing Offer
                </span>
                <h2 className="font-heading font-bold uppercase text-4xl sm:text-6xl text-[#F8F6F0] mt-2 leading-none">
                  The Gold Full Detail
                </h2>
                <p className="font-body text-sm sm:text-base text-[#AAA69D] mt-4 max-w-xl leading-relaxed">
                  Give your vehicle the complete refresh it deserves with our
                  featured interior and exterior detailing offer.
                </p>
              </div>

              <div className="lg:text-right shrink-0">
                <span className="font-body text-[11px] uppercase tracking-[0.2em] text-[#AAA69D] block">
                  Advertised Starting Price
                </span>
                <span className="font-heading font-bold text-5xl sm:text-7xl text-[#D6B36A] leading-none block mt-1">
                  $99.99
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-8">
              {[
                "Interior cleaning.",
                "Exterior cleaning.",
                "Complimentary engine wash.",
                "Light seat and floor shampoo.",
              ].map((inc) => (
                <div
                  key={inc}
                  className="flex items-center gap-3.5 bg-[#080808]/70 border border-[#292722] px-4 py-3.5 rounded-sm"
                >
                  <span className="w-5 h-5 rounded-full bg-[#D6B36A]/15 border border-[#D6B36A] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-[#D6B36A]" />
                  </span>
                  <span className="font-body text-sm text-[#F8F6F0]">{inc}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pt-4">
              <p className="font-body text-xs text-[#AAA69D] max-w-md leading-relaxed">
                Contact us directly to confirm availability and vehicle
                eligibility. Advertised $99.99 starting rate is subject to
                confirmation and vehicle size/condition.
              </p>
              <a
                href="#contact"
                onClick={() =>
                  selectServiceAndJump("Gold Full Detail ($99.99 Starting)")
                }
                className="shrink-0 inline-flex items-center justify-center gap-2 bg-[#D6B36A] hover:bg-[#B99551] text-[#080808] font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] px-8 py-4 rounded-sm transition-all"
              >
                Claim Your Gold Detail
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. Services Section */}
      <section
        id="services"
        className="py-24 bg-[#111111] border-y border-[#292722]"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="max-w-2xl mb-16">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.24em] text-[#D6B36A]">
              Detailing Menu
            </span>
            <h2 className="font-heading font-bold uppercase text-4xl sm:text-6xl text-[#F8F6F0] mt-2 leading-[1.02]">
              Exceptional Care.
              <br />
              Every Detail.
            </h2>
            <p className="font-body text-sm sm:text-base text-[#AAA69D] mt-4 leading-relaxed">
              From everyday vehicle maintenance to deeper paint refinement,
              discover detailing services designed around your vehicle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service, idx) => (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (idx % 4) * 0.07 }}
                className="group bg-[#171717] border border-[#292722] hover:border-[#D6B36A] rounded-sm overflow-hidden flex flex-col transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-transparent to-transparent" />
                  <span className="absolute top-3.5 left-3.5 font-body text-[10px] font-semibold uppercase tracking-[0.2em] bg-[#080808]/90 text-[#D6B36A] border border-[#D6B36A]/40 px-2.5 py-1 rounded-sm">
                    {service.number}
                  </span>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-heading font-bold text-2xl text-[#F8F6F0] group-hover:text-[#D6B36A] transition-colors">
                    {service.title}
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-[#AAA69D] mt-2 leading-relaxed flex-1">
                    {service.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#292722]">
                    <a
                      href="#contact"
                      onClick={() => selectServiceAndJump(service.title)}
                      className="inline-flex items-center justify-between w-full font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#D6B36A] hover:text-[#F8F6F0] transition-colors"
                    >
                      <span>Contact To Book</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Paint Enhancement & Restoration Showcase */}
      <section className="relative py-28 overflow-hidden border-b border-[#292722]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1920&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-[#080808]/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/75 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8">
          <div className="max-w-2xl">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.24em] text-[#D6B36A]">
              Paint Refinement
            </span>
            <h2 className="font-heading font-bold uppercase text-4xl sm:text-6xl text-[#F8F6F0] mt-2 leading-[1.02]">
              Bring Back The <span className="text-[#D6B36A]">Brilliance.</span>
            </h2>
            <p className="font-body text-sm sm:text-base text-[#AAA69D] mt-4 leading-relaxed">
              Give your vehicle a refreshed appearance with professional paint
              enhancement and detailing treatments.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-7">
              {[
                "Clay bar treatment",
                "Paint polishing",
                "One-step paint enhancement",
                "Ceramic spray sealants",
              ].map((feat) => (
                <div
                  key={feat}
                  className="flex items-center gap-2.5 bg-[#171717]/90 border border-[#292722] px-4 py-3 rounded-sm"
                >
                  <Sparkles className="w-4 h-4 text-[#D6B36A] shrink-0" />
                  <span className="font-body text-xs sm:text-sm text-[#F8F6F0]">
                    {feat}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <a
                href="#contact"
                onClick={() => selectServiceAndJump("Paint Polishing")}
                className="inline-flex items-center gap-2 bg-[#D6B36A] hover:bg-[#B99551] text-[#080808] font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] px-8 py-4 rounded-sm transition-all"
              >
                Ask About Paint Enhancement
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Interior Transformation Section */}
      <section className="py-24 bg-[#111111] border-b border-[#292722]">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div className="rounded-sm overflow-hidden border border-[#292722]">
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80"
              alt="Clean luxury vehicle interior cabin"
              loading="lazy"
              className="w-full h-[450px] object-cover"
            />
          </div>

          <div>
            <span className="font-body text-xs font-semibold uppercase tracking-[0.24em] text-[#D6B36A]">
              Cabin Sanctuary
            </span>
            <h2 className="font-heading font-bold uppercase text-4xl sm:text-5xl text-[#F8F6F0] mt-2 leading-[1.04]">
              Step Inside Something Fresh.
            </h2>
            <p className="font-body text-sm sm:text-base text-[#AAA69D] mt-4 leading-relaxed">
              Your vehicle's interior deserves the same attention as its
              exterior. From vacuuming to upholstery shampooing and leather
              conditioning, enjoy a cleaner, refreshed cabin.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-7">
              {[
                "Interior vacuuming",
                "Surface cleaning",
                "Leather conditioning",
                "Seat shampooing",
                "Floor shampooing",
                "Deeper extraction services where available",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 font-body text-xs sm:text-sm text-[#F8F6F0]"
                >
                  <Check className="w-4 h-4 text-[#D6B36A] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <a
                href="#contact"
                onClick={() => selectServiceAndJump("Interior Detailing")}
                className="inline-flex items-center gap-2 bg-[#D6B36A] hover:bg-[#B99551] text-[#080808] font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] px-8 py-4 rounded-sm transition-all"
              >
                Book Interior Detailing
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Commercial & Fleet Detailing */}
      <section className="py-24 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="max-w-2xl mb-14">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.24em] text-[#D6B36A]">
              Commercial &amp; Business Care
            </span>
            <h2 className="font-heading font-bold uppercase text-4xl sm:text-5xl text-[#F8F6F0] mt-2 leading-[1.04]">
              Professional Care For Your Fleet.
            </h2>
            <p className="font-body text-sm sm:text-base text-[#AAA69D] mt-3 leading-relaxed">
              NYC Finest Auto Spa also caters to commercial vehicles,
              dealership needs, and private drivers. Contact us directly to
              confirm availability and pricing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Car,
                title: "PRIVATE VEHICLES",
                desc: "Detailing solutions for everyday drivers and personal vehicles.",
              },
              {
                icon: Building2,
                title: "DEALERSHIPS",
                desc: "Vehicle appearance care for automotive dealership requirements.",
              },
              {
                icon: Truck,
                title: "COMMERCIAL FLEETS",
                desc: "Detailing support for business vehicle fleets.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="p-7 rounded-sm bg-[#171717] border border-[#292722] hover:border-[#D6B36A]/60 transition-colors flex flex-col justify-between"
              >
                <div>
                  <card.icon className="w-6 h-6 text-[#D6B36A] mb-4" />
                  <h3 className="font-heading font-bold uppercase text-2xl text-[#F8F6F0]">
                    {card.title}
                  </h3>
                  <p className="font-body text-sm text-[#AAA69D] mt-2.5 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
                <a
                  href="#contact"
                  onClick={() =>
                    selectServiceAndJump(`Fleet / Commercial (${card.title})`)
                  }
                  className="mt-6 inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#D6B36A] hover:text-[#F8F6F0]"
                >
                  Request A Fleet Quote
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Behind The Shine — Our Gallery */}
      <section
        id="gallery"
        className="py-24 bg-[#111111] border-y border-[#292722]"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-body text-xs font-semibold uppercase tracking-[0.24em] text-[#D6B36A]">
                Behind The Shine
              </span>
              <h2 className="font-heading font-bold uppercase text-4xl sm:text-5xl text-[#F8F6F0] mt-2">
                The Finest Finishes.
              </h2>
              <p className="font-body text-xs text-[#AAA69D] mt-2">
                * Representative luxury automotive imagery shown until project
                photos are uploaded.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {GALLERY_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveGalleryCat(cat)}
                  className={`font-body text-xs px-3.5 py-2 rounded-sm border transition-all ${
                    activeGalleryCat === cat
                      ? "bg-[#D6B36A] border-[#D6B36A] text-[#080808] font-semibold"
                      : "bg-[#171717] border-[#292722] text-[#AAA69D] hover:text-[#F8F6F0]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredGallery.map((photo, idx) => (
              <motion.div
                layout
                key={photo.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                onClick={() => setLightboxItem(photo)}
                className="break-inside-avoid group relative rounded-sm overflow-hidden bg-[#171717] border border-[#292722] cursor-pointer"
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  loading="lazy"
                  className={`w-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                    idx % 2 === 0 ? "h-72" : "h-80"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/20 to-transparent" />
                <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#080808]/80 border border-[#D6B36A]/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4 text-[#D6B36A]" />
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D6B36A]">
                    {photo.category}
                  </span>
                  <h3 className="font-heading font-semibold text-lg text-[#F8F6F0] mt-0.5">
                    {photo.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-[#080808]/95 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button
              aria-label="Close lightbox"
              onClick={() => setLightboxItem(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-[#171717] border border-[#292722] text-[#F8F6F0] hover:text-[#D6B36A]"
            >
              <X size={22} />
            </button>
            <motion.div
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full rounded-sm overflow-hidden bg-[#171717] border border-[#292722]"
            >
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="w-full max-h-[75vh] object-cover"
              />
              <div className="p-4">
                <span className="font-body text-[10px] uppercase tracking-widest text-[#D6B36A]">
                  {lightboxItem.category}
                </span>
                <p className="font-heading font-semibold text-lg text-[#F8F6F0]">
                  {lightboxItem.title}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 10. Why Choose NYC Finest Auto Spa? */}
      <section className="py-24 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div className="rounded-sm overflow-hidden border border-[#292722]">
            <img
              src="https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=80"
              alt="Professional automotive detailing care"
              loading="lazy"
              className="w-full h-[460px] object-cover"
            />
          </div>

          <div>
            <span className="font-body text-xs font-semibold uppercase tracking-[0.24em] text-[#D6B36A]">
              Why Choose Us
            </span>
            <h2 className="font-heading font-bold uppercase text-4xl sm:text-5xl text-[#F8F6F0] mt-2 leading-[1.04]">
              The Finest Care Comes To You.
            </h2>

            <div className="mt-7 space-y-3">
              {[
                {
                  title: "Mobile Convenience",
                  desc: "Enjoy detailing at your location within the confirmed service area.",
                },
                {
                  title: "Multiple Detailing Services",
                  desc: "From regular cleaning to deeper paint enhancement treatments.",
                },
                {
                  title: "Interior & Exterior Care",
                  desc: "A complete approach to vehicle appearance and cleanliness.",
                },
                {
                  title: "Private & Commercial Vehicles",
                  desc: "Services for personal drivers, dealerships, and fleet customers.",
                },
                {
                  title: "Direct Communication",
                  desc: "Convenient booking through WhatsApp, Instagram, and phone.",
                },
              ].map((pt, i) => (
                <div
                  key={pt.title}
                  className="p-4 rounded-sm bg-[#171717] border border-[#292722] flex items-start gap-4"
                >
                  <span className="font-body font-bold text-xs text-[#D6B36A] mt-0.5">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-heading font-bold text-xl text-[#F8F6F0]">
                      {pt.title}
                    </h3>
                    <p className="font-body text-xs sm:text-sm text-[#AAA69D] mt-0.5">
                      {pt.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. How It Works */}
      <section className="py-24 bg-[#111111] border-y border-[#292722]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.24em] text-[#D6B36A]">
              Simple Process
            </span>
            <h2 className="font-heading font-bold uppercase text-4xl sm:text-5xl text-[#F8F6F0] mt-2">
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                num: "01",
                title: "Choose Your Service",
                desc: "Explore the detailing services or featured Gold Full Detail offer.",
              },
              {
                num: "02",
                title: "Contact Our Team",
                desc: "Reach out through WhatsApp, Instagram, or phone to discuss your vehicle and get a quote.",
              },
              {
                num: "03",
                title: "Confirm Your Detailing",
                desc: "Confirm your location, service, pricing, and appointment directly with the team.",
              },
            ].map((step) => (
              <div
                key={step.num}
                className="p-8 rounded-sm bg-[#171717] border border-[#292722] text-center"
              >
                <div className="w-12 h-12 rounded-full border border-[#D6B36A] text-[#D6B36A] font-body font-bold text-sm flex items-center justify-center mx-auto mb-5">
                  {step.num}
                </div>
                <h3 className="font-heading font-bold uppercase text-2xl text-[#F8F6F0]">
                  {step.title}
                </h3>
                <p className="font-body text-sm text-[#AAA69D] mt-2.5 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#D6B36A] hover:bg-[#B99551] text-[#080808] font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] px-8 py-4 rounded-sm transition-all"
            >
              Let's Get Your Vehicle Looking Its Best.
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 12. Service Area Section */}
      <section id="service-areas" className="py-24 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="max-w-2xl mb-14">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.24em] text-[#D6B36A]">
              Mobile Coverage
            </span>
            <h2 className="font-heading font-bold uppercase text-4xl sm:text-5xl text-[#F8F6F0] mt-2 leading-[1.04]">
              The Finest Detailing Across NYC.
            </h2>
            <p className="font-body text-sm sm:text-base text-[#AAA69D] mt-3 leading-relaxed">
              Bringing mobile automotive detailing to drivers throughout our New
              York service areas. Service availability depends on your specific
              address. Please note that Jersey City and Union City are outside the
              advertised service area.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                area: "QUEENS",
                desc: "Premium mobile detailing for customers across the confirmed service area.",
              },
              {
                area: "BROOKLYN",
                desc: "Convenient mobile detailing for Brooklyn customers.",
              },
              {
                area: "LONG ISLAND",
                desc: "On-location vehicle care across the confirmed Long Island service area.",
              },
            ].map((loc) => (
              <div
                key={loc.area}
                className="p-7 rounded-sm bg-[#171717] border border-[#292722]"
              >
                <div className="flex items-center gap-2 text-[#D6B36A] mb-3">
                  <MapPin className="w-4 h-4" />
                  <span className="font-body text-[11px] font-semibold uppercase tracking-[0.2em]">
                    New York
                  </span>
                </div>
                <h3 className="font-heading font-bold text-2xl text-[#F8F6F0]">
                  {loc.area}
                </h3>
                <p className="font-body text-sm text-[#AAA69D] mt-2 leading-relaxed">
                  {loc.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-sm bg-[#111111] border border-[#292722]">
            <p className="font-body text-xs text-[#AAA69D]">
              Availability depends on your exact address. Jersey City and Union
              City are outside the advertised service area.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 bg-[#D6B36A] hover:bg-[#B99551] text-[#080808] font-body text-xs font-semibold uppercase tracking-[0.16em] px-6 py-3.5 rounded-sm transition-all"
            >
              Check Your Location
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 13. Booking & Contact Section (Primary Conversion) */}
      <section
        id="contact"
        className="py-24 bg-[#111111] border-t border-[#292722]"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Direct WhatsApp, Phone & Instagram */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="font-body text-xs font-semibold uppercase tracking-[0.24em] text-[#D6B36A]">
                Direct Booking Channels
              </span>
              <h2 className="font-heading font-bold uppercase text-4xl sm:text-5xl text-[#F8F6F0] mt-2 leading-[1.03]">
                Your Vehicle Deserves The <span className="text-[#D6B36A]">Finest.</span>
              </h2>
              <p className="font-body text-sm sm:text-base text-[#AAA69D] mt-4 leading-relaxed">
                Ready for a complete vehicle refresh? Contact NYC Finest Auto Spa
                to discuss your detailing needs and arrange your appointment.
              </p>

              <div className="mt-8 space-y-3.5 font-body text-sm">
                <div className="p-4 rounded-sm bg-[#171717] border border-[#D6B36A]/50">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#D6B36A] block">
                    WhatsApp (Primary)
                  </span>
                  <span className="font-semibold text-[#F8F6F0] text-base">
                    (646) 606-9355
                  </span>
                </div>
                <div className="p-4 rounded-sm bg-[#171717] border border-[#292722]">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#AAA69D] block">
                    Call / Text
                  </span>
                  <span className="font-semibold text-[#F8F6F0] text-base">
                    (718) 635-3627
                  </span>
                </div>
                <div className="p-4 rounded-sm bg-[#171717] border border-[#292722]">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#AAA69D] block">
                    Instagram
                  </span>
                  <span className="font-semibold text-[#F8F6F0] text-base">
                    @nycfinestautospa
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#D6B36A] hover:bg-[#B99551] text-[#080808] font-body text-xs sm:text-sm font-bold uppercase tracking-[0.16em] px-6 py-4 rounded-sm transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Book Through WhatsApp
              </a>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center justify-center gap-2 bg-[#171717] hover:bg-[#22201C] border border-[#292722] text-[#F8F6F0] font-body text-xs font-semibold uppercase tracking-[0.14em] px-4 py-3.5 rounded-sm transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D6B36A]" />
                  Call Or Text
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#171717] hover:bg-[#22201C] border border-[#292722] text-[#F8F6F0] font-body text-xs font-semibold uppercase tracking-[0.14em] px-4 py-3.5 rounded-sm transition-colors"
                >
                  <InstagramIcon className="w-3.5 h-3.5 text-[#D6B36A]" />
                  Message On Instagram
                </a>
              </div>
            </div>
          </div>

          {/* Right: Inquiry Notes Form (No fake booking confirmation) */}
          <div className="lg:col-span-7 bg-[#080808] border border-[#292722] rounded-sm p-6 sm:p-8">
            <div className="mb-5">
              <h3 className="font-heading font-bold uppercase text-2xl text-[#F8F6F0]">
                Detailing Inquiry Details
              </h3>
              <p className="font-body text-xs text-[#AAA69D] mt-1">
                No automated booking backend is connected—use WhatsApp, phone,
                or Instagram to send and confirm your inquiry directly.
              </p>
            </div>

            {inquiryReady ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="w-10 h-10 text-[#D6B36A] mx-auto mb-3" />
                <h4 className="font-heading font-bold uppercase text-2xl text-[#F8F6F0]">
                  Details Ready To Send
                </h4>
                <p className="font-body text-sm text-[#AAA69D] max-w-md mx-auto mt-2 leading-relaxed">
                  Please share your{" "}
                  <span className="text-[#F8F6F0] font-medium">
                    {inquiry.service}
                  </span>{" "}
                  details for your{" "}
                  <span className="text-[#F8F6F0] font-medium">
                    {inquiry.makeModel}
                  </span>{" "}
                  (ZIP: {inquiry.zipCode}) directly via WhatsApp, phone, or
                  Instagram to arrange your appointment.
                </p>
                <div className="flex flex-wrap justify-center gap-3 mt-6">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#D6B36A] text-[#080808] font-body text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-sm"
                  >
                    Open WhatsApp
                  </a>
                  <button
                    onClick={() => setInquiryReady(false)}
                    className="font-body text-xs uppercase tracking-wider text-[#AAA69D] hover:text-[#F8F6F0] px-4 py-3"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleInquirySubmit}
                noValidate
                className="space-y-4 font-body"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#AAA69D] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={inquiry.fullName}
                      onChange={(e) =>
                        setInquiry({ ...inquiry, fullName: e.target.value })
                      }
                      placeholder="Your full name"
                      className="w-full bg-[#171717] border border-[#292722] rounded-sm px-3.5 py-2.5 text-sm text-[#F8F6F0] focus:outline-none focus:border-[#D6B36A]"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-[#D6B36A] mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs text-[#AAA69D] mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={inquiry.phone}
                      onChange={(e) =>
                        setInquiry({ ...inquiry, phone: e.target.value })
                      }
                      placeholder="(718) 000-0000"
                      className="w-full bg-[#171717] border border-[#292722] rounded-sm px-3.5 py-2.5 text-sm text-[#F8F6F0] focus:outline-none focus:border-[#D6B36A]"
                    />
                    {errors.phone && (
                      <p className="text-xs text-[#D6B36A] mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#AAA69D] mb-1">
                      Vehicle Make &amp; Model *
                    </label>
                    <input
                      type="text"
                      value={inquiry.makeModel}
                      onChange={(e) =>
                        setInquiry({ ...inquiry, makeModel: e.target.value })
                      }
                      placeholder="e.g. Mercedes-Benz S-Class"
                      className="w-full bg-[#171717] border border-[#292722] rounded-sm px-3.5 py-2.5 text-sm text-[#F8F6F0] focus:outline-none focus:border-[#D6B36A]"
                    />
                    {errors.makeModel && (
                      <p className="text-xs text-[#D6B36A] mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.makeModel}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs text-[#AAA69D] mb-1">
                      Vehicle Type
                    </label>
                    <select
                      value={inquiry.vehicleType}
                      onChange={(e) =>
                        setInquiry({ ...inquiry, vehicleType: e.target.value })
                      }
                      className="w-full bg-[#171717] border border-[#292722] rounded-sm px-3.5 py-2.5 text-sm text-[#F8F6F0] focus:outline-none focus:border-[#D6B36A]"
                    >
                      <option value="Sedan">Sedan</option>
                      <option value="SUV">SUV</option>
                      <option value="Coupe / Sports Car">Coupe / Sports Car</option>
                      <option value="Truck">Truck</option>
                      <option value="Commercial / Fleet">Commercial / Fleet</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs text-[#AAA69D] mb-1">
                      Desired Service
                    </label>
                    <select
                      value={inquiry.service}
                      onChange={(e) =>
                        setInquiry({ ...inquiry, service: e.target.value })
                      }
                      className="w-full bg-[#171717] border border-[#292722] rounded-sm px-3.5 py-2.5 text-sm text-[#F8F6F0] focus:outline-none focus:border-[#D6B36A]"
                    >
                      <option value="Gold Full Detail ($99.99 Starting)">
                        Gold Full Detail ($99.99 Starting)
                      </option>
                      {SERVICES.map((s) => (
                        <option key={s.number} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-[#AAA69D] mb-1">
                      ZIP Code *
                    </label>
                    <input
                      type="text"
                      value={inquiry.zipCode}
                      onChange={(e) =>
                        setInquiry({ ...inquiry, zipCode: e.target.value })
                      }
                      placeholder="e.g. 11101"
                      className="w-full bg-[#171717] border border-[#292722] rounded-sm px-3.5 py-2.5 text-sm text-[#F8F6F0] focus:outline-none focus:border-[#D6B36A]"
                    />
                    {errors.zipCode && (
                      <p className="text-xs text-[#D6B36A] mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.zipCode}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs text-[#AAA69D] mb-1">
                      Preferred Appointment Date
                    </label>
                    <input
                      type="date"
                      value={inquiry.date}
                      onChange={(e) =>
                        setInquiry({ ...inquiry, date: e.target.value })
                      }
                      className="w-full bg-[#171717] border border-[#292722] rounded-sm px-3.5 py-2.5 text-sm text-[#F8F6F0] focus:outline-none focus:border-[#D6B36A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#AAA69D] mb-1">
                    Additional Details
                  </label>
                  <textarea
                    rows={3}
                    value={inquiry.details}
                    onChange={(e) =>
                      setInquiry({ ...inquiry, details: e.target.value })
                    }
                    placeholder="Share vehicle condition notes or preferred time..."
                    className="w-full bg-[#171717] border border-[#292722] rounded-sm px-3.5 py-2.5 text-sm text-[#F8F6F0] focus:outline-none focus:border-[#D6B36A] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#171717] hover:bg-[#D6B36A] text-[#D6B36A] hover:text-[#080808] border border-[#D6B36A] text-xs font-semibold uppercase tracking-[0.16em] py-3.5 rounded-sm transition-all"
                >
                  Prepare Inquiry Summary
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 14. Instagram Social Section */}
      <section className="py-20 bg-[#080808] border-t border-[#292722]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-[#D6B36A] font-body text-xs font-semibold uppercase tracking-[0.22em]">
                <InstagramIcon className="w-4 h-4" />
                <span>@nycfinestautospa</span>
              </div>
              <h2 className="font-heading font-bold uppercase text-4xl sm:text-5xl text-[#F8F6F0] mt-2">
                Follow The Finest.
              </h2>
              <p className="font-body text-sm text-[#AAA69D] mt-2 max-w-xl">
                See vehicle transformations, detailing work, and updates from NYC
                Finest Auto Spa.
              </p>
              <p className="font-body text-[11px] text-[#AAA69D]/75 mt-1">
                * Representative automotive images shown; not presented as live
                Instagram posts.
              </p>
            </div>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 bg-[#D6B36A] hover:bg-[#B99551] text-[#080808] font-body text-xs font-semibold uppercase tracking-[0.16em] px-6 py-3.5 rounded-sm transition-all"
            >
              <InstagramIcon className="w-4 h-4" />
              Follow On Instagram
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {INSTAGRAM_TILES.map((tile) => (
              <a
                key={tile.id}
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative h-60 rounded-sm overflow-hidden bg-[#171717] border border-[#292722]"
              >
                <img
                  src={tile.image}
                  alt={tile.caption}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-transparent" />
                <p className="absolute bottom-3.5 left-4 right-4 font-body text-xs text-[#F8F6F0]">
                  {tile.caption}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 15. FAQ Section */}
      <section className="py-24 bg-[#111111] border-t border-[#292722]">
        <div className="max-w-3xl mx-auto px-5 md:px-8">
          <div className="text-center mb-12">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.24em] text-[#D6B36A]">
              Questions &amp; Answers
            </span>
            <h2 className="font-heading font-bold uppercase text-4xl sm:text-5xl text-[#F8F6F0] mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-sm bg-[#171717] border border-[#292722] overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <span className="font-heading font-semibold text-lg sm:text-xl text-[#F8F6F0] pr-4">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#D6B36A] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 font-body text-sm text-[#AAA69D] leading-relaxed border-t border-[#292722] pt-4">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 16. Final Cinematic Call To Action */}
      <section className="relative py-28 overflow-hidden border-t border-[#292722]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1920&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-[#080808]/82" />
        <div className="relative z-10 max-w-4xl mx-auto px-5 md:px-8 text-center">
          <h2 className="font-heading font-bold uppercase text-4xl sm:text-6xl text-[#F8F6F0] leading-[1.02]">
            Not Just Clean.
            <br />
            <span className="text-[#D6B36A]">NYC Finest.</span>
          </h2>
          <p className="font-body text-base sm:text-lg text-[#AAA69D] mt-4">
            Experience mobile detailing that puts your vehicle first.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#D6B36A] hover:bg-[#B99551] text-[#080808] font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] px-8 py-4 rounded-sm transition-all"
            >
              Book Your Detail
            </a>
            <a
              href="#gold-detail"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#171717]/90 hover:bg-[#22201C] border border-[#D6B36A]/60 text-[#F8F6F0] font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] px-8 py-4 rounded-sm transition-all"
            >
              Get The Gold Full Detail
            </a>
          </div>
        </div>
      </section>

      {/* 17. Footer */}
      <footer className="bg-[#080808] border-t border-[#292722] pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#292722]">
            <div>
              <SpaEmblemLogo />
              <p className="font-body text-xs text-[#AAA69D] leading-relaxed mt-4">
                Professional mobile auto detailing throughout Queens, Brooklyn,
                and Long Island.
              </p>
            </div>

            <div>
              <h4 className="font-body font-semibold uppercase text-xs tracking-[0.2em] text-[#D6B36A] mb-4">
                Navigation
              </h4>
              <ul className="space-y-2.5 font-body text-xs text-[#AAA69D]">
                {[
                  { label: "Home", href: "#home" },
                  { label: "Services", href: "#services" },
                  { label: "Gold Full Detail", href: "#gold-detail" },
                  { label: "Gallery", href: "#gallery" },
                  { label: "Service Areas", href: "#service-areas" },
                  { label: "Contact", href: "#contact" },
                ].map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="hover:text-[#F8F6F0] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-body font-semibold uppercase text-xs tracking-[0.2em] text-[#D6B36A] mb-4">
                Contact
              </h4>
              <ul className="space-y-2.5 font-body text-xs text-[#AAA69D]">
                <li>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F8F6F0] transition-colors"
                  >
                    WhatsApp: (646) 606-9355
                  </a>
                </li>
                <li>
                  <a
                    href={PHONE_HREF}
                    className="hover:text-[#F8F6F0] transition-colors"
                  >
                    Phone: (718) 635-3627
                  </a>
                </li>
                <li>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F8F6F0] transition-colors"
                  >
                    Instagram: @nycfinestautospa
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-body font-semibold uppercase text-xs tracking-[0.2em] text-[#D6B36A] mb-4">
                Service Areas
              </h4>
              <p className="font-body text-xs text-[#AAA69D] leading-relaxed">
                Queens, Brooklyn, Long Island.
              </p>
              <p className="font-body text-[11px] text-[#AAA69D]/80 mt-2 leading-relaxed">
                Jersey City and Union City are outside the advertised service
                area.
              </p>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-xs text-[#AAA69D]">
            <p>&copy; 2026 NYC Finest Auto Spa. All Rights Reserved.</p>
            <p className="font-heading uppercase tracking-[0.2em] text-sm text-[#D6B36A]">
              Excellence In Every Detail.
            </p>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile WhatsApp CTA */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with NYC Finest Auto Spa"
        className="md:hidden fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 bg-[#D6B36A] hover:bg-[#B99551] text-[#080808] font-body text-xs font-bold uppercase tracking-wider px-4 py-3 rounded-full shadow-2xl"
      >
        <MessageCircle className="w-4 h-4" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}

export default App;