import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Search,
  MapPin,
  Calendar,
  Home,
  CheckCircle,
  ArrowRight,
  ShieldCheck,
  Star,
  Heart,
  Wifi,
  Zap,
  Droplets,
  Lock,
  Phone,
  Mail,
  Instagram,
  Twitter,
  Facebook,
  ChevronRight,
  Users,
  BadgeCheck,
  TrendingUp,
  Clock,
  Menu,
  X,
} from "lucide-react";

// ─── DATA ──────────────────────────────────────────────────────────────────

const HOSTELS = [
  {
    id: 1,
    name: "Greenview Student Lodge",
    location: "Beside UNILAG Gate 2, Akoka",
    university: "UNILAG",
    price: 120000,
    type: "Self Contain",
    rating: 4.8,
    reviews: 124,
    badge: "Verified",
    amenities: ["wifi", "power", "water", "security"],
    image:
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzdHVkZW50JTIwcm9vbXxlbnwxfHx8fDE3NzkzODE5MDN8MA&ixlib=rb-4.1.0&q=80&w=800",
    available: true,
  },
  {
    id: 2,
    name: "Campus View Hostel",
    location: "Ile-Ife, 5 mins from OAU gate",
    university: "OAU",
    price: 95000,
    type: "Shared Room",
    rating: 4.6,
    reviews: 89,
    badge: "Trusted Host",
    amenities: ["wifi", "power", "security"],
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxtb2Rlcm4lMjBob3N0ZWwlMjByb29tfGVufDF8fHx8MTc3OTM4MTkwM3ww&ixlib=rb-4.1.0&q=80&w=800",
    available: true,
  },
  {
    id: 3,
    name: "Sunrise Private Quarters",
    location: "Ugbowo, UNIBEN Expressway",
    university: "UNIBEN",
    price: 150000,
    type: "Private Room",
    rating: 4.9,
    reviews: 203,
    badge: "Top Rated",
    amenities: ["wifi", "power", "water", "security"],
    image:
      "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBiZWRyb29tfGVufDF8fHx8MTc3OTM4MTkwM3ww&ixlib=rb-4.1.0&q=80&w=800",
    available: false,
  },
  {
    id: 4,
    name: "Eagle's Nest Residence",
    location: "New Owerri, 3 mins from FUTO",
    university: "FUTO",
    price: 80000,
    type: "Shared Room",
    rating: 4.5,
    reviews: 67,
    badge: "Verified",
    amenities: ["power", "water", "security"],
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBiZWRyb29tfGVufDF8fHx8MTc3OTM4MTkwM3ww&ixlib=rb-4.1.0&q=80&w=800",
    available: true,
  },
  {
    id: 5,
    name: "Palm Court Suites",
    location: "Samaru, close to ABU campus",
    university: "ABU",
    price: 110000,
    type: "Self Contain",
    rating: 4.7,
    reviews: 156,
    badge: "Top Rated",
    amenities: ["wifi", "power", "water", "security"],
    image:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBiZWRyb29tfGVufDF8fHx8MTc3OTM4MTkwM3ww&ixlib=rb-4.1.0&q=80&w=800",
    available: true,
  },
  {
    id: 6,
    name: "Harbour Light Lodge",
    location: "Choba, near UNIPORT gate",
    university: "UNIPORT",
    price: 85000,
    type: "Private Room",
    rating: 4.4,
    reviews: 44,
    badge: "Verified",
    amenities: ["wifi", "power", "security"],
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxtb2Rlcm4lMjBsaXZpbmclMjByb29tfGVufDF8fHx8MTc3OTM4MTkwM3ww&ixlib=rb-4.1.0&q=80&w=800",
    available: true,
  },
  {
    id: 7,
    name: "Goldie Student Villa",
    location: "Goldie Street, 10 mins to UNICAL gate",
    university: "UNICAL",
    price: 130000,
    type: "Self Contain",
    rating: 4.5,
    reviews: 72,
    badge: "Verified",
    amenities: ["power", "water", "security"],
    image:
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    available: true,
  },
  {
    id: 8,
    name: "Etta Agbor Lodge",
    location: "Etta Agbor Layout, opposite UNICAL small gate",
    university: "UNICAL",
    price: 90000,
    type: "Shared Room",
    rating: 4.3,
    reviews: 45,
    badge: "Trusted Host",
    amenities: ["wifi", "power", "security"],
    image:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    available: true,
  },
  {
    id: 9,
    name: "Marian Prime Apartments",
    location: "Marian Road, Calabar",
    university: "UNICAL",
    price: 180000,
    type: "Private Room",
    rating: 4.8,
    reviews: 115,
    badge: "Top Rated",
    amenities: ["wifi", "power", "water", "security"],
    image:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    available: false,
  },
];

const UNIVERSITIES = [
  { name: "UNILAG", full: "University of Lagos", count: 340, city: "Lagos" },
  {
    name: "UNICAL",
    full: "University of Calabar",
    count: 452,
    city: "Calabar",
  },
  { name: "OAU", full: "Obafemi Awolowo Univ.", count: 218, city: "Ile-Ife" },
  { name: "UNIBEN", full: "Univ. of Benin", count: 195, city: "Benin City" },
  { name: "ABU", full: "Ahmadu Bello Univ.", count: 162, city: "Zaria" },
  {
    name: "UNIPORT",
    full: "Univ. of Port Harcourt",
    count: 143,
    city: "Port Harcourt",
  },
  {
    name: "FUTO",
    full: "Fed. Univ. of Tech., Owerri",
    count: 118,
    city: "Owerri",
  },
  { name: "LASU", full: "Lagos State Univ.", count: 97, city: "Ojo" },
  { name: "UI", full: "Univ. of Ibadan", count: 201, city: "Ibadan" },
];

const TESTIMONIALS = [
  {
    name: "Chioma Eze",
    university: "UNICAL · 300L",
    text: "Found my self-contain within 2 days of moving to Calabar. The physical escort feature gave my parents peace of mind before I committed to paying.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1612983133700-739c8f358334?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHlvdW5nJTIwYWZyaWNhbiUyMHdvbWFufGVufDF8fHx8MTc3OTM4MTkwOXww&ixlib=rb-4.1.0&q=80&w=200",
  },
  {
    name: "Emeka Okonkwo",
    university: "OAU · 200L",
    text: "I wasted my first year staying in an overpriced, unverified hostel. HostelFinder completely changed my second year — verified documents, fair pricing, easy messaging with the landlord.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1612213993024-b0ed04dfb248?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMGFmcmljYW4lMjBtYW4lMjBzbWlsaW5nfGVufDF8fHx8MTc3OTM4MTkxMnww&ixlib=rb-4.1.0&q=80&w=200",
  },
  {
    name: "Fatima Bello",
    university: "ABU · 400L",
    text: "The escort booking is genius. Having a verified agent accompany me to inspect the property before I paid was a game-changer. 100% recommend to every fresher.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1756588534346-e8899364757b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHlvdW5nJTIwbmlnZXJpYW4lMjB3b21hbnxlbnwxfHx8fDE3NzkzODE5MTV8MA&ixlib=rb-4.1.0&q=80&w=200",
  },
];

const AMENITY_ICONS: Record<string, React.ReactNode> = {
  wifi: <Wifi className="w-3.5 h-3.5" />,
  power: <Zap className="w-3.5 h-3.5" />,
  water: <Droplets className="w-3.5 h-3.5" />,
  security: <Lock className="w-3.5 h-3.5" />,
};

const AMENITY_LABELS: Record<string, string> = {
  wifi: "WiFi",
  power: "24h Power",
  water: "Running Water",
  security: "Security",
};

const BADGE_COLORS: Record<string, string> = {
  Verified: "bg-blue-50 text-blue-600 border-blue-100",
  "Trusted Host": "bg-emerald-50 text-emerald-600 border-emerald-100",
  "Top Rated": "bg-amber-50 text-amber-600 border-amber-100",
};

// ─── SUB COMPONENTS ────────────────────────────────────────────────────────

const Logo = () => (
  <div className="flex items-center gap-2">
    <svg
      viewBox="0 0 100 100"
      className="w-7 h-7 text-primary"
      fill="currentColor"
    >
      {Array.from({ length: 12 }).map((_, i) => (
        <ellipse
          key={i}
          cx="50"
          cy="22"
          rx="5"
          ry="15"
          transform={`rotate(${i * 30} 50 50)`}
          className="opacity-90"
        />
      ))}
    </svg>
    <span className="font-bold text-lg tracking-tight text-foreground uppercase">
      HostelFinder
    </span>
  </div>
);

const HostelCard = ({
  hostel,
  index,
}: {
  hostel: (typeof HOSTELS)[0];
  index: number;
}) => {
  const [saved, setSaved] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group hover:shadow-md transition-shadow"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={hostel.image}
          alt={hostel.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Overlay badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <span
            className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border ${BADGE_COLORS[hostel.badge]} backdrop-blur-sm`}
          >
            {hostel.badge}
          </span>
          {!hostel.available && (
            <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-gray-900/70 text-white backdrop-blur-sm">
              Taken
            </span>
          )}
        </div>
        {/* Save button */}
        <button
          onClick={() => setSaved(!saved)}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors ${
            saved
              ? "bg-red-500 text-white"
              : "bg-white/80 text-gray-500 hover:bg-white"
          }`}
        >
          <Heart className={`w-4 h-4 ${saved ? "fill-current" : ""}`} />
        </button>
        {/* University tag */}
        <div className="absolute bottom-3 left-3">
          <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-gray-900/70 text-white backdrop-blur-sm tracking-wide">
            {hostel.university}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-semibold text-gray-900 text-sm leading-tight">
            {hostel.name}
          </h3>
          <div className="flex items-center gap-1 shrink-0">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="text-xs font-semibold text-gray-700">
              {hostel.rating}
            </span>
            <span className="text-xs text-gray-400">({hostel.reviews})</span>
          </div>
        </div>

        <div className="flex items-center gap-1 mb-3">
          <MapPin className="w-3 h-3 text-gray-400 shrink-0" />
          <p className="text-xs text-gray-500 truncate">{hostel.location}</p>
        </div>

        {/* Amenities */}
        <div className="flex items-center gap-1.5 mb-4 flex-wrap">
          {hostel.amenities.map((a) => (
            <span
              key={a}
              className="flex items-center gap-1 text-[10px] font-medium text-gray-500 bg-gray-50 px-2 py-0.5 rounded-full border border-gray-100"
            >
              {AMENITY_ICONS[a]}
              {AMENITY_LABELS[a]}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div>
            <span className="text-base font-bold text-gray-900">
              ₦{hostel.price.toLocaleString()}
            </span>
            <span className="text-xs text-gray-400 font-normal"> /yr</span>
          </div>
          <button
            className={`text-xs font-semibold px-4 py-2 rounded-full transition-colors ${
              hostel.available
                ? "bg-primary text-white hover:bg-primary/90"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
            disabled={!hostel.available}
          >
            {hostel.available ? "View Details" : "Unavailable"}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// ─── MAIN COMPONENT ────────────────────────────────────────────────────────

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = ["All", "Self Contain", "Private Room", "Shared Room"];
  const filteredHostels =
    activeFilter === "All"
      ? HOSTELS
      : HOSTELS.filter((h) => h.type === activeFilter);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20">
      {/* ── NAVIGATION ──────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-black/5">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Logo />

          <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-gray-500">
            <a
              href="#hostels"
              className="hover:text-gray-900 transition-colors"
            >
              Find Hostel
            </a>
            <a
              href="#how-it-works"
              className="hover:text-gray-900 transition-colors"
            >
              How It Works
            </a>
            <a href="#" className="hover:text-gray-900 transition-colors">
              Physical Escort
            </a>
            <a href="#" className="hover:text-gray-900 transition-colors">
              Saved
            </a>
          </div>

          <div className="hidden md:flex items-center gap-4 text-sm font-medium text-gray-500">
            <a href="#" className="hover:text-gray-900 transition-colors">
              List Property
            </a>
            <a
              href="#"
              className="px-5 py-2 text-gray-900 bg-white rounded-full shadow-sm border border-gray-200 hover:border-gray-300 transition-colors"
            >
              Sign In
            </a>
            <a
              href="#"
              className="px-5 py-2 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors"
            >
              Get Started
            </a>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-3 text-sm font-medium text-gray-700">
            <a
              href="#hostels"
              className="block py-2 hover:text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              Find Hostel
            </a>
            <a
              href="#how-it-works"
              className="block py-2 hover:text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              How It Works
            </a>
            <a href="#" className="block py-2 hover:text-primary">
              Physical Escort
            </a>
            <a href="#" className="block py-2 hover:text-primary">
              List Property
            </a>
            <div className="flex gap-3 pt-2">
              <a
                href="#"
                className="flex-1 py-2.5 text-center border border-gray-200 rounded-full hover:bg-gray-50"
              >
                Sign In
              </a>
              <a
                href="#"
                className="flex-1 py-2.5 text-center bg-primary text-white rounded-full"
              >
                Get Started
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* ── HERO ────────────────────────────────────────────────────── */}
      <main className="container mx-auto px-6 pt-12 pb-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column */}
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-1.5 text-xs font-medium text-gray-600 mb-6 shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              5,000+ verified hostels across Nigeria
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="text-[3.5rem] leading-[1.1] font-semibold text-gray-900 tracking-tight mb-8"
            >
              <span className="text-gray-400">Connecting you to the</span>
              <br />
              perfect hostel
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex items-center gap-2 mb-10"
            >
              {["Private", "Shared", "Self-Contain"].map((t) => (
                <span
                  key={t}
                  className="px-4 py-1.5 rounded-full bg-white text-xs font-medium border border-gray-200 shadow-sm"
                >
                  {t}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-full p-2 flex items-center shadow-sm border border-gray-100 max-w-md"
            >
              <MapPin className="w-4 h-4 text-gray-400 ml-3" />
              <input
                type="text"
                placeholder="University, City or Campus Area"
                className="flex-1 bg-transparent border-none outline-none px-3 text-sm text-gray-600 placeholder:text-gray-400"
              />
              <button className="bg-primary text-white p-3 rounded-full hover:bg-primary/90 transition-colors">
                <Search className="w-4 h-4" strokeWidth={3} />
              </button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="mt-5 text-xs text-gray-400 font-medium pl-1"
            >
              Popular:{" "}
              <a href="#" className="hover:text-primary transition-colors">
                UNILAG
              </a>{" "}
              ·{" "}
              <a href="#" className="hover:text-primary transition-colors">
                OAU
              </a>{" "}
              ·{" "}
              <a href="#" className="hover:text-primary transition-colors">
                UNIBEN
              </a>{" "}
              ·{" "}
              <a href="#" className="hover:text-primary transition-colors">
                ABU Zaria
              </a>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-14 border-l-2 border-primary/20 pl-6"
            >
              <p className="text-sm text-gray-600 leading-relaxed max-w-xs font-medium">
                "Turning student housing into a seamless experience. Let us
                guide you to your perfect place near campus."
              </p>
            </motion.div>
          </div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative h-[580px] rounded-[2rem] overflow-hidden shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1653895168758-411ef6038015?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBidWlsZGluZyUyMGV4dGVyaW9yfGVufDF8fHx8MTc3OTM4MTkwM3ww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Modern student hostel exterior"
              className="w-full h-full object-cover"
            />
            {/* Floating stats pill */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm px-4 py-2.5 rounded-2xl shadow-lg flex items-center gap-3"
            >
              <div className="flex -space-x-2">
                {[
                  "https://images.unsplash.com/photo-1730768813881-ba6135d13a90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100",
                  "https://images.unsplash.com/photo-1612983133700-739c8f358334?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100",
                  "https://images.unsplash.com/photo-1612213993024-b0ed04dfb248?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100",
                ].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    className="w-7 h-7 rounded-full border-2 border-white object-cover"
                    alt="Student"
                  />
                ))}
              </div>
              <div>
                <p className="text-xs font-bold text-gray-900">
                  10,000+ students
                </p>
                <p className="text-[10px] text-gray-500">found their home</p>
              </div>
            </motion.div>

            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="absolute bottom-6 right-6 bg-white p-5 rounded-2xl shadow-xl max-w-[220px]"
            >
              <div className="flex items-center gap-1 mb-1">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              </div>
              <h3 className="font-bold text-gray-900 text-sm mb-1">
                Campus View Hostel
              </h3>
              <p className="text-xs text-gray-500 mb-4 leading-relaxed">
                Verified docs · High security · 5 mins from gate
              </p>
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm">
                  ₦150,000
                  <span className="text-xs font-normal text-gray-500">/yr</span>
                </span>
                <button className="bg-primary text-white p-2 rounded-full hover:bg-primary/90 transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </main>

      {/* ── TRUST BAR ───────────────────────────────────────────────── */}
      <div className="border-y border-black/5 bg-white py-6 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-3">
            {[
              {
                icon: <Users className="w-4 h-4" />,
                label: "10,000+ Students Housed",
              },
              {
                icon: <BadgeCheck className="w-4 h-4" />,
                label: "5,000+ Verified Hostels",
              },
              {
                icon: (
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                ),
                label: "4.8 Average Rating",
              },
              {
                icon: <ShieldCheck className="w-4 h-4" />,
                label: "NIN-Verified Hosts",
              },
              {
                icon: <TrendingUp className="w-4 h-4" />,
                label: "15+ Universities Covered",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-2 text-gray-600 text-sm font-medium"
              >
                <span className="text-primary">{item.icon}</span>
                {item.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── FEATURED HOSTELS ────────────────────────────────────────── */}
      <section id="hostels" className="bg-background py-24 px-6">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-primary text-sm font-semibold uppercase tracking-widest mb-2"
              >
                Featured Listings
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl font-semibold text-gray-900"
              >
                Hostels near your campus
              </motion.h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-4 py-1.5 text-sm font-medium rounded-full border transition-colors ${
                    activeFilter === f
                      ? "bg-primary text-white border-primary"
                      : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHostels.map((hostel, i) => (
              <HostelCard key={hostel.id} hostel={hostel} index={i} />
            ))}
          </div>

          <div className="text-center mt-10">
            <button className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:border-gray-300 hover:shadow-sm transition-all">
              View All Hostels
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ── FEATURES & STATS ────────────────────────────────────────── */}
      <section className="bg-white rounded-t-[3rem] pt-24 pb-24 px-6">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">
                Why HostelFinder
              </p>
              <h2 className="text-4xl font-semibold text-gray-900 leading-tight mb-4">
                Trusted by
                <br />
                <span className="font-normal">10,000+ Students</span>
              </h2>
              <p className="text-gray-500 text-sm max-w-md mb-10 leading-relaxed">
                Only we connect you directly to verified hosts and provide
                dedicated physical inspection escorts for your peace of mind.
              </p>

              <div className="flex items-center gap-8 border-t border-gray-100 pt-8">
                <div className="flex -space-x-3">
                  {[
                    "https://images.unsplash.com/photo-1730768813881-ba6135d13a90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100",
                    "https://images.unsplash.com/photo-1612983133700-739c8f358334?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100",
                    "https://images.unsplash.com/photo-1612213993024-b0ed04dfb248?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100",
                    "https://images.unsplash.com/photo-1756588534346-e8899364757b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100",
                  ].map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      className="w-10 h-10 rounded-full border-2 border-white object-cover"
                      alt="Student"
                    />
                  ))}
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900">10k+</h4>
                  <p className="text-xs text-gray-500 font-medium mt-0.5">
                    Happy students
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900">5k+</h4>
                  <p className="text-xs text-gray-500 font-medium mt-0.5">
                    Hostels listed
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900">4.8★</h4>
                  <p className="text-xs text-gray-500 font-medium mt-0.5">
                    Avg rating
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {[
                {
                  icon: <MapPin className="w-5 h-5 text-white" />,
                  title: "Explore campus surroundings",
                  desc: "Accurate locations, distances to campus gates, and amenities in verified neighbourhoods.",
                },
                {
                  icon: <ShieldCheck className="w-5 h-5 text-white" />,
                  title: "Find highly verified hostels",
                  desc: "Thorough document verification and compliance checks — see only trustworthy listings.",
                },
                {
                  icon: <CheckCircle className="w-5 h-5 text-white" />,
                  title: "Book physical escorts",
                  desc: "Reserve a verified agent to conduct in-person property inspections before you commit.",
                },
                {
                  icon: <Clock className="w-5 h-5 text-white" />,
                  title: "Real-time availability",
                  desc: "Live updates on hostel availability so you never waste time on an already-taken room.",
                },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="flex items-start gap-5 p-4 rounded-2xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100 group cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shrink-0 shadow-md">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1 text-sm">
                      {item.title}
                    </h4>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity self-center" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ────────────────────────────────────────────── */}
      <section id="how-it-works" className="bg-white pb-24 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-2">
              Simple Process
            </p>
            <h2 className="text-3xl font-semibold text-gray-900">
              Find your hostel in 3 steps
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* connector line */}
            <div className="hidden md:block absolute top-10 left-1/6 right-1/6 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

            {[
              {
                step: "01",
                icon: <Search className="w-6 h-6 text-primary" />,
                title: "Search your school",
                desc: "Enter your university or campus area to browse all verified hostels nearby, with filters for type, price and amenities.",
              },
              {
                step: "02",
                icon: <MapPin className="w-6 h-6 text-primary" />,
                title: "Inspect in person",
                desc: "Book a physical escort — a verified agent who visits the property with you before you make any payment.",
              },
              {
                step: "03",
                icon: <Home className="w-6 h-6 text-primary" />,
                title: "Move in safely",
                desc: "Chat with the verified host, finalise terms, and move in with total confidence knowing every document was checked.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="bg-gray-50 rounded-2xl p-8 border border-gray-100 relative"
              >
                <span className="absolute top-6 right-6 text-5xl font-black text-gray-100 select-none">
                  {item.step}
                </span>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── UNIVERSITIES ────────────────────────────────────────────── */}
      <section className="bg-background py-24 px-6">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-2">
                Coverage
              </p>
              <h2 className="text-3xl font-semibold text-gray-900">
                Find hostels near your university
              </h2>
            </div>
            <a
              href="#"
              className="text-sm font-medium text-primary flex items-center gap-1 hover:gap-2 transition-all"
            >
              See all universities <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {UNIVERSITIES.map((uni, i) => (
              <motion.a
                key={uni.name}
                href="#"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="bg-white rounded-2xl p-5 border border-gray-100 hover:border-primary/30 hover:shadow-md transition-all group"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-xs font-black text-primary bg-primary/10 px-2.5 py-1 rounded-lg tracking-wide">
                    {uni.name}
                  </span>
                  <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                </div>
                <p className="text-sm font-medium text-gray-900 mb-0.5">
                  {uni.full}
                </p>
                <p className="text-xs text-gray-400">{uni.city}</p>
                <p className="text-xs font-semibold text-gray-500 mt-3">
                  {uni.count} hostels available
                </p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ────────────────────────────────────────────── */}
      <section className="bg-white py-24 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-2">
              Student Reviews
            </p>
            <h2 className="text-3xl font-semibold text-gray-900">
              What students are saying
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-gray-50 rounded-2xl p-7 border border-gray-100"
              >
                <div className="flex gap-0.5 mb-5">
                  {Array(t.rating)
                    .fill(0)
                    .map((_, s) => (
                      <Star
                        key={s}
                        className="w-4 h-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                </div>
                <p className="text-sm text-gray-700 leading-relaxed mb-6">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    className="w-10 h-10 rounded-full object-cover"
                    alt={t.name}
                  />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      {t.name}
                    </p>
                    <p className="text-xs text-gray-400">{t.university}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SEARCH WIDGET ───────────────────────────────────────────── */}
      <div className="bg-background py-12 px-6">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gray-900 rounded-3xl p-10 max-w-5xl mx-auto text-center"
          >
            <h2 className="text-2xl font-semibold text-white mb-1">
              Ready to find your hostel?
            </h2>
            <p className="text-sm text-gray-400 mb-8">
              Search across thousands of verified listings near your campus
            </p>

            <div className="flex flex-col md:flex-row items-center gap-3 bg-white p-3 rounded-2xl shadow-sm">
              <div className="flex-1 flex items-center gap-3 px-4 py-2 border-b md:border-b-0 md:border-r border-gray-100 w-full">
                <Home className="w-4 h-4 text-gray-400 shrink-0" />
                <select className="w-full bg-transparent text-sm font-medium text-gray-700 outline-none cursor-pointer appearance-none">
                  <option>Hostel Type</option>
                  <option>Private Room</option>
                  <option>Shared Room</option>
                  <option>Self Contain</option>
                </select>
              </div>
              <div className="flex-1 flex items-center gap-3 px-4 py-2 border-b md:border-b-0 md:border-r border-gray-100 w-full">
                <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                <select className="w-full bg-transparent text-sm font-medium text-gray-700 outline-none cursor-pointer appearance-none">
                  <option>University</option>
                  <option>UNILAG</option>
                  <option>OAU</option>
                  <option>UNIBEN</option>
                  <option>ABU</option>
                  <option>UNIPORT</option>
                  <option>FUTO</option>
                </select>
              </div>
              <div className="flex-1 flex items-center gap-3 px-4 py-2 border-b md:border-b-0 md:border-r border-gray-100 w-full">
                <Calendar className="w-4 h-4 text-gray-400 shrink-0" />
                <select className="w-full bg-transparent text-sm font-medium text-gray-700 outline-none cursor-pointer appearance-none">
                  <option>Available From</option>
                  <option>Immediately</option>
                  <option>Next Month</option>
                  <option>Next Session</option>
                </select>
              </div>
              <div className="flex-1 flex items-center gap-3 px-4 py-2 w-full">
                <span className="text-gray-400 font-medium shrink-0">₦</span>
                <select className="w-full bg-transparent text-sm font-medium text-gray-700 outline-none cursor-pointer appearance-none">
                  <option>Max Price</option>
                  <option>₦100k</option>
                  <option>₦150k</option>
                  <option>₦200k</option>
                  <option>₦300k+</option>
                </select>
              </div>
              <button className="w-full md:w-auto bg-primary text-white px-8 py-3 rounded-xl font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 shrink-0">
                <Search className="w-4 h-4" />
                Search
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── LIST PROPERTY CTA ───────────────────────────────────────── */}
      <section className="bg-background py-12 px-6 pb-24">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-10 max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-8 border border-gray-100 shadow-sm"
          >
            <div className="flex-1">
              <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-2">
                For Landlords & Agents
              </p>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                List your property on HostelFinder
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Reach thousands of students looking for accommodation. Listing
                is free. Get your hostel verified, boost your visibility, and
                manage bookings with ease.
              </p>
            </div>
            <div className="flex flex-col gap-3 shrink-0">
              <a
                href="#"
                className="px-7 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-colors text-center text-sm"
              >
                List Your Property
              </a>
              <a
                href="#"
                className="px-7 py-3 bg-gray-50 text-gray-700 rounded-full font-medium hover:bg-gray-100 transition-colors text-center text-sm border border-gray-200"
              >
                Learn More
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────────────── */}
      <footer className="bg-gray-900 text-white pt-16 pb-8 px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 mb-14">
            {/* Brand */}
            <div className="col-span-2 md:col-span-4 lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <svg
                  viewBox="0 0 100 100"
                  className="w-7 h-7 text-primary"
                  fill="currentColor"
                >
                  {Array.from({ length: 12 }).map((_, i) => (
                    <ellipse
                      key={i}
                      cx="50"
                      cy="22"
                      rx="5"
                      ry="15"
                      transform={`rotate(${i * 30} 50 50)`}
                      className="opacity-90"
                    />
                  ))}
                </svg>
                <span className="font-bold text-lg tracking-tight uppercase">
                  HostelFinder
                </span>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed max-w-xs mb-6">
                Nigeria's most trusted student hostel discovery platform.
                Verified listings, physical escorts, and safe housing for every
                student.
              </p>
              <div className="flex items-center gap-3">
                {[Twitter, Instagram, Facebook].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Students */}
            <div>
              <h4 className="font-semibold text-sm mb-4 text-gray-200">
                For Students
              </h4>
              <ul className="space-y-3 text-sm text-gray-400">
                {[
                  "Find Hostel",
                  "Browse by University",
                  "Physical Escort",
                  "Saved Listings",
                  "How It Works",
                  "Student Safety",
                ].map((l) => (
                  <li key={l}>
                    <a href="#" className="hover:text-white transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Landlords */}
            <div>
              <h4 className="font-semibold text-sm mb-4 text-gray-200">
                For Landlords
              </h4>
              <ul className="space-y-3 text-sm text-gray-400">
                {[
                  "List Property",
                  "Verification Process",
                  "Pricing & Packages",
                  "Host Dashboard",
                  "Escort Agents",
                  "Host Guidelines",
                ].map((l) => (
                  <li key={l}>
                    <a href="#" className="hover:text-white transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-semibold text-sm mb-4 text-gray-200">
                Company
              </h4>
              <ul className="space-y-3 text-sm text-gray-400">
                {[
                  "About Us",
                  "Blog",
                  "Careers",
                  "Press",
                  "Contact Us",
                  "Privacy Policy",
                  "Terms of Service",
                ].map((l) => (
                  <li key={l}>
                    <a href="#" className="hover:text-white transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact strip */}
          <div className="border-t border-white/10 pt-8 mb-8">
            <div className="flex flex-wrap gap-6">
              <a
                href="tel:+2348100000000"
                className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4" /> +234 810 000 0000
              </a>
              <a
                href="mailto:hello@hostelfinder.ng"
                className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4" /> hello@hostelfinder.ng
              </a>
              <span className="flex items-center gap-2 text-sm text-gray-400">
                <MapPin className="w-4 h-4" /> Calabar, Nigeria
              </span>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
            <p>
              © {new Date().getFullYear()} HostelFinder. All rights reserved.
              Made with ♥ for Nigerian students.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-gray-300 transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-gray-300 transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-gray-300 transition-colors">
                Cookies
              </a>
              <a href="#" className="hover:text-gray-300 transition-colors">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
