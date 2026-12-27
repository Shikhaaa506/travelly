
import TripPlanner from "./pages/TripPlanner";

import { Routes, Route, Link } from "react-router-dom";
import DestinationDetails from "./pages/DestinationDetails";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  MapPin,
  Search,
  Menu,
  Plane,
  Mountain,
  Waves,
  Trees,
  Camera,
  Star,
} from "lucide-react";

const destinations = [
  {
    id: 1,
    slug: "bali",
    name: "Bali",
    country: "Indonesia",
    category: "Beaches",
    price: "$899",
    rating: "4.9",
    days: "5 Days",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900",
    tag: "Most Popular",
  },
  {
    id: 2,
    slug: "swiss-alps",
    name: "Swiss Alps",
    country: "Switzerland",
    category: "Mountains",
    price: "$1,299",
    rating: "4.9",
    days: "7 Days",
    image:
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=900",
    tag: "Trending",
  },
  {
    id: 3,
    slug: "santorini",
    name: "Santorini",
    country: "Greece",
    category: "Beaches",
    price: "$999",
    rating: "4.8",
    days: "4 Days",
    image:
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=900",
    tag: "Top Rated",
  },
  {
    id: 4,
    slug: "kyoto",
    name: "Kyoto",
    country: "Japan",
    category: "Nature",
    price: "$1,099",
    rating: "4.8",
    days: "6 Days",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=900",
    tag: "Hidden Gem",
  },
  {
    id: 5,
    slug: "swiss-lake",
    name: "Swiss Lake",
    country: "Switzerland",
    category: "Nature",
    price: "$1,199",
    rating: "4.9",
    days: "5 Days",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900",
    tag: "Editor's Pick",
  },
  {
    id: 6,
    slug: "maui",
    name: "Maui",
    country: "Hawaii",
    category: "Beaches",
    price: "$1,399",
    rating: "4.9",
    days: "6 Days",
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=900",
    tag: "Adventure",
  },
];

const categories = [
  { name: "All", icon: <Compass size={17} /> },
  { name: "Mountains", icon: <Mountain size={17} /> },
  { name: "Beaches", icon: <Waves size={17} /> },
  { name: "Nature", icon: <Trees size={17} /> },
];

const moods = [
  {
    title: "Beach Therapy",
    subtitle: "For the ocean lovers",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=700",
    icon: <Waves size={20} />,
  },
  {
    title: "Mountain Souls",
    subtitle: "Find your high point",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=700",
    icon: <Mountain size={20} />,
  },
  {
    title: "Into the Wild",
    subtitle: "Reconnect with nature",
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?w=700",
    icon: <Trees size={20} />,
  },
];

function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredDestinations = destinations.filter((destination) => {
    const matchesCategory =
      activeCategory === "All" ||
      destination.category === activeCategory;

    const matchesSearch =
      destination.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      destination.country.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="min-h-screen bg-[#FFF8F0] text-[#263238]">
            {/* NAVBAR */}
            <nav className="relative z-50 flex items-center justify-between px-6 py-5 md:px-12 lg:px-20">
              <a href="#" className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF704F] text-white">
                  <Plane size={22} />
                </div>
                <span className="text-2xl font-extrabold tracking-tight">
                  travel<span className="text-[#FF704F]">ly.</span>
                </span>
              </a>

              <div className="hidden items-center gap-9 text-sm font-semibold md:flex">
                <a href="#" className="text-[#FF704F]">Home</a>
                <a href="#destinations" className="transition hover:text-[#FF704F]">
                  Explore
                </a>
                <a href="#experiences" className="transition hover:text-[#FF704F]">
                  Experiences
                </a>
                <a href="#about" className="transition hover:text-[#FF704F]">
                  About us
                </a>
              </div>

              <div className="hidden items-center gap-4 md:flex">
                <button className="text-sm font-bold transition hover:text-[#FF704F]">
                  Log in
                </button>
                <button className="rounded-full bg-[#263238] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#FF704F]">
                  Sign up <ArrowUpRight className="ml-1 inline" size={16} />
                </button>
              </div>

              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="rounded-xl bg-white p-2 md:hidden"
                aria-label="Toggle navigation"
              >
                <Menu size={25} />
              </button>

              {menuOpen && (
                <div className="absolute left-0 right-0 top-full mx-4 rounded-2xl bg-white p-6 shadow-xl md:hidden">
                  <div className="flex flex-col gap-5 font-semibold">
                    <a href="#" onClick={() => setMenuOpen(false)}>Home</a>
                    <a href="#destinations" onClick={() => setMenuOpen(false)}>Explore</a>
                    <a href="#experiences" onClick={() => setMenuOpen(false)}>Experiences</a>
                    <a href="#about" onClick={() => setMenuOpen(false)}>About us</a>
                    <button className="rounded-full bg-[#FF704F] py-3 text-white">
                      Sign up
                    </button>
                  </div>
                </div>
              )}
            </nav>

            {/* HERO SECTION */}
            <main>
              <section className="px-5 pb-16 pt-8 md:px-12 lg:px-20 lg:pt-12">
                <div className="grid items-center gap-12 lg:grid-cols-2">
                  <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                  >
                    <div className="mb-7 inline-flex items-center gap-2 rounded-full bg-[#FFE8DF] px-4 py-2 text-sm font-bold text-[#FF704F]">
                      <Camera size={16} />
                      YOUR NEXT CHAPTER STARTS HERE
                    </div>

                    <h1 className="max-w-2xl text-5xl font-black leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
                      Collect moments,
                      <span className="block text-[#FF704F]">
                        not things.
                      </span>
                    </h1>

                    <p className="mt-7 max-w-lg text-base leading-8 text-gray-500 md:text-lg">
                      Discover incredible destinations, find your travel vibe,
                      and turn those someday plans into unforgettable memories.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-4">
                      <a
                        href="#destinations"
                        className="rounded-full bg-[#FF704F] px-7 py-4 font-bold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-1 hover:bg-[#f45b3b]"
                      >
                        Explore destinations
                        <ArrowRight className="ml-2 inline" size={18} />
                      </a>

                      <a
                        href="#experiences"
                        className="rounded-full border border-gray-300 px-7 py-4 font-bold transition hover:border-[#FF704F] hover:text-[#FF704F]"
                      >
                        Find your vibe
                      </a>
                    </div>

                    <div className="mt-12 flex items-center gap-5">
                      <div className="flex -space-x-3">
                        {[
                          "photo-1534528741775-53994a69daeb",
                          "photo-1500648767791-00dcc994a43e",
                          "photo-1531123897727-8f129e1688ce",
                        ].map((photo) => (
                          <img
                            key={photo}
                            src={`https://images.unsplash.com/${photo}?w=100`}
                            alt="Traveler"
                            className="h-11 w-11 rounded-full border-4 border-[#FFF8F0] object-cover"
                          />
                        ))}
                      </div>

                      <div>
                        <div className="flex items-center gap-1 text-sm font-extrabold">
                          <Star size={15} fill="#FFB547" color="#FFB547" />
                          4.9/5
                        </div>
                        <p className="text-xs text-gray-500">
                          Loved by adventure seekers
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                  >
                    <div className="relative h-[420px] overflow-hidden rounded-[2rem] sm:h-[520px]">
                      <img
                        src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200"
                        alt="Beautiful mountain lake surrounded by mountains"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                      <div className="absolute bottom-8 left-8 text-white">
                        <p className="text-sm font-semibold uppercase tracking-widest">
                          Discover the extraordinary
                        </p>
                        <h2 className="mt-2 text-3xl font-extrabold">
                          Somewhere beautiful.
                        </h2>
                      </div>
                    </div>

                    <div className="absolute -left-5 top-12 hidden rounded-2xl bg-white p-4 shadow-xl sm:block">
                      <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-[#FFE8DF] p-3 text-[#FF704F]">
                          <MapPin size={22} />
                        </div>
                        <div>
                          <p className="text-xs text-gray-400">Popular destination</p>
                          <p className="font-extrabold">Lake Como, Italy</p>
                        </div>
                      </div>
                    </div>

                    <div className="absolute -bottom-6 right-5 rounded-2xl bg-white p-4 shadow-xl sm:right-8">
                      <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-yellow-100 p-3 text-yellow-600">
                          <Star size={21} fill="currentColor" />
                        </div>
                        <div>
                          <p className="text-xl font-black">4.9/5</p>
                          <p className="text-xs text-gray-400">Traveler rating</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </section>

              {/* SEARCH BAR */}
              <section className="px-5 md:px-12 lg:px-20">
                <div className="mx-auto max-w-5xl rounded-3xl bg-white p-5 shadow-xl shadow-orange-100/60 md:p-7">
                  <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
                    <div className="flex items-center gap-4">
                      <div className="rounded-2xl bg-[#FFE8DF] p-4 text-[#FF704F]">
                        <Search size={23} />
                      </div>
                      <div className="flex-1">
                        <label className="text-xs font-bold uppercase tracking-wider text-gray-400">
                          Where do you want to go?
                        </label>
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => {
                            setSearchQuery(e.target.value);
                            document
                              .getElementById("destinations")
                              ?.scrollIntoView({ behavior: "smooth" });
                          }}
                          placeholder="Search destinations..."
                          className="mt-1 w-full bg-transparent text-base font-bold outline-none placeholder:font-normal placeholder:text-gray-400"
                        />
                      </div>
                    </div>

                    <a
                      href="#destinations"
                      className="rounded-full bg-[#FF704F] px-8 py-4 text-center font-bold text-white transition hover:bg-[#f45b3b]"
                    >
                      Find adventures <ArrowRight className="ml-2 inline" size={17} />
                    </a>
                  </div>
                </div>
              </section>

              {/* DESTINATIONS */}
              <section id="destinations" className="px-5 py-24 md:px-12 lg:px-20">
                <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
                  <div>
                    <p className="mb-3 text-sm font-extrabold uppercase tracking-widest text-[#FF704F]">
                      THE WORLD IS WAITING
                    </p>
                    <h2 className="text-4xl font-black tracking-tight md:text-5xl">
                      Trending destinations<span className="text-[#FF704F]">.</span>
                    </h2>
                    <p className="mt-4 text-gray-500">
                      Places that deserve a spot on your bucket list.
                    </p>
                  </div>

                  <a
                    href="#experiences"
                    className="font-bold text-[#FF704F] hover:underline"
                  >
                    Explore all <ArrowUpRight className="ml-1 inline" size={17} />
                  </a>
                </div>

                {/* CATEGORY FILTERS */}
                <div className="mb-9 flex flex-wrap gap-3">
                  {categories.map((category) => (
                    <button
                      key={category.name}
                      onClick={() => setActiveCategory(category.name)}
                      className={`flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition ${
                        activeCategory === category.name
                          ? "bg-[#263238] text-white"
                          : "bg-white text-gray-500 hover:bg-[#FFE8DF] hover:text-[#FF704F]"
                      }`}
                    >
                      {category.icon}
                      {category.name}
                    </button>
                  ))}
                </div>

                {/* CLICKABLE DESTINATION CARDS */}
                <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredDestinations.map((destination, index) => (
                    <Link
                      to={`/destination/${destination.slug}`}
                      key={destination.id}
                      className="block"
                    >
                      <motion.article
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.08 }}
                        className="group overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
                      >
                        <div className="relative h-64 overflow-hidden">
                          <img
                            src={destination.image}
                            alt={destination.name}
                            className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                          />

                          <span className="absolute left-4 top-4 rounded-full bg-white/95 px-4 py-2 text-xs font-extrabold">
                            {destination.tag}
                          </span>

                          <span
                            aria-hidden="true"
                            className="absolute bottom-4 right-4 rounded-full bg-white p-3 text-[#263238] shadow-lg transition group-hover:bg-[#FF704F] group-hover:text-white"
                          >
                            <ArrowUpRight size={20} />
                          </span>
                        </div>

                        <div className="p-5">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="text-xl font-extrabold">
                                {destination.name}
                              </h3>
                              <p className="mt-1 flex items-center gap-1 text-sm text-gray-400">
                                <MapPin size={14} />
                                {destination.country}
                              </p>
                            </div>

                            <div className="flex items-center gap-1 text-sm font-bold">
                              <Star size={15} fill="#FFB547" color="#FFB547" />
                              {destination.rating}
                            </div>
                          </div>

                          <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                            <div>
                              <span className="text-xs text-gray-400">Starting from</span>
                              <p className="text-xl font-black text-[#FF704F]">
                                {destination.price}
                                <span className="text-xs font-normal text-gray-400">
                                  {" "} / person
                                </span>
                              </p>
                            </div>

                            <span className="rounded-full bg-[#FFF2EB] px-4 py-2 text-xs font-bold text-[#FF704F]">
                              {destination.days}
                            </span>
                          </div>
                        </div>
                      </motion.article>
                    </Link>
                  ))}
                </div>

                {filteredDestinations.length === 0 && (
                  <div className="rounded-3xl bg-white py-16 text-center">
                    <Compass size={40} className="mx-auto text-[#FF704F]" />
                    <h3 className="mt-4 text-xl font-bold">No destinations found</h3>
                    <p className="mt-2 text-gray-500">
                      Try another destination or category.
                    </p>
                    <button
                      onClick={() => {
                        setSearchQuery("");
                        setActiveCategory("All");
                      }}
                      className="mt-5 font-bold text-[#FF704F]"
                    >
                      Clear filters
                    </button>
                  </div>
                )}
              </section>

              {/* TRAVEL BY MOOD */}
              <section
                id="experiences"
                className="bg-[#FDEDE3] px-5 py-24 md:px-12 lg:px-20"
              >
                <div className="mb-12 text-center">
                  <p className="mb-3 text-sm font-extrabold uppercase tracking-widest text-[#FF704F]">
                    YOUR KIND OF ADVENTURE
                  </p>
                  <h2 className="text-4xl font-black md:text-5xl">
                    What's your travel mood?
                  </h2>
                  <p className="mx-auto mt-4 max-w-lg text-gray-500">
                    Every traveler has a vibe. Find yours and let the journey begin.
                  </p>
                </div>

                <div className="grid gap-7 md:grid-cols-3">
                  {moods.map((mood, index) => (
                    <motion.div
                      key={mood.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="group relative h-80 overflow-hidden rounded-3xl"
                    >
                      <img
                        src={mood.image}
                        alt={mood.title}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                      <div className="absolute bottom-7 left-7 text-white">
                        <div className="mb-4 inline-flex rounded-xl bg-white/20 p-3 backdrop-blur-md">
                          {mood.icon}
                        </div>
                        <h3 className="text-2xl font-extrabold">{mood.title}</h3>
                        <p className="mt-2 text-sm text-white/80">{mood.subtitle}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>

              {/* PROMOTIONAL BANNER */}
              <section className="px-5 py-24 md:px-12 lg:px-20">
                <div className="relative overflow-hidden rounded-[2rem] bg-[#263238] px-7 py-16 text-center text-white md:px-16 md:py-20">
                  <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full bg-[#FF704F]/20 blur-3xl" />
                  <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#FFD166]/10 blur-3xl" />

                  <div className="relative z-10 mx-auto max-w-2xl">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-[#FFD166]">
                      <Plane size={16} />
                      YOUR NEXT ADVENTURE AWAITS
                    </span>

                    <h2 className="mt-7 text-4xl font-black leading-tight md:text-5xl">
                      Life is short.
                      <span className="block text-[#FF9A7F]">
                        Take the trip.
                      </span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-lg leading-7 text-gray-300">
                      Stop waiting for the perfect moment. Find a place, pack your
                      bags, and create a story worth telling.
                    </p>

                    <a
                      href="#destinations"
                      className="mt-9 inline-flex items-center rounded-full bg-[#FF704F] px-8 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-[#f45b3b]"
                    >
                      Start exploring <ArrowRight className="ml-2" size={18} />
                    </a>
                  </div>
                </div>
              </section>
            </main>

            {/* FOOTER */}
            <footer id="about" className="bg-white px-5 pb-8 pt-16 md:px-12 lg:px-20">
              <div className="grid gap-12 border-b border-gray-100 pb-12 md:grid-cols-2 lg:grid-cols-4">
                <div>
                  <a href="#" className="flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF704F] text-white">
                      <Plane size={22} />
                    </div>
                    <span className="text-2xl font-extrabold">
                      travel<span className="text-[#FF704F]">ly.</span>
                    </span>
                  </a>

                  <p className="mt-5 max-w-xs text-sm leading-7 text-gray-500">
                    Making travel feel less like planning and more like living.
                    Find your next adventure with Travelly.
                  </p>
                </div>

                <div>
                  <h4 className="mb-5 font-extrabold">Explore</h4>
                  <div className="flex flex-col gap-3 text-sm text-gray-500">
                    <a href="#destinations" className="hover:text-[#FF704F]">Destinations</a>
                    <a href="#experiences" className="hover:text-[#FF704F]">Experiences</a>
                    <a href="#destinations" className="hover:text-[#FF704F]">Travel inspiration</a>
                  </div>
                </div>

                <div>
                  <h4 className="mb-5 font-extrabold">Company</h4>
                  <div className="flex flex-col gap-3 text-sm text-gray-500">
                    <a href="#about" className="hover:text-[#FF704F]">About us</a>
                    <a href="#about" className="hover:text-[#FF704F]">Our story</a>
                    <a href="#about" className="hover:text-[#FF704F]">Contact</a>
                  </div>
                </div>

                <div>
                  <h4 className="mb-5 font-extrabold">Follow the journey</h4>
                  <div className="flex flex-wrap gap-3 text-sm font-semibold">
                    <a href="#" className="rounded-full bg-[#FFF2EB] px-4 py-2 text-[#FF704F] hover:bg-[#FF704F] hover:text-white">
                      Instagram
                    </a>
                    <a href="#" className="rounded-full bg-[#FFF2EB] px-4 py-2 text-[#FF704F] hover:bg-[#FF704F] hover:text-white">
                      Twitter
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center justify-between gap-4 pt-7 text-center text-xs text-gray-400 md:flex-row">
                <p>© 2026 Travelly. All rights reserved.</p>
                <p>Made for the love of travel. ✈️</p>
              </div>
            </footer>
          </div>
        }
      />

      <Route
        path="/destination/:slug"
        element={<DestinationDetails />}
      />

      <Route
        path="/plan-trip/:slug"
        element={<TripPlanner />}
      />
    </Routes>
  );
}

export default App;
