
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Star,
  CalendarDays,
  Plane,
  CheckCircle,
} from "lucide-react";

const destinationData: Record<
  string,
  {
    name: string;
    country: string;
    description: string;
    price: string;
    days: string;
    rating: string;
    image: string;
    highlights: string[];
  }
> = {
  bali: {
    name: "Bali",
    country: "Indonesia",
    description:
      "Discover tropical beaches, beautiful temples, green rice terraces and unforgettable sunsets. Bali is perfect for travelers looking for relaxation and adventure.",
    price: "$899",
    days: "5 Days",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1400",
    highlights: [
      "Explore beautiful beaches",
      "Visit traditional temples",
      "Discover Ubud rice terraces",
      "Enjoy tropical sunsets",
    ],
  },

  "swiss-alps": {
    name: "Swiss Alps",
    country: "Switzerland",
    description:
      "Experience breathtaking mountain landscapes, peaceful villages and crystal-clear lakes. The Swiss Alps are a dream destination for nature and adventure lovers.",
    price: "$1,299",
    days: "7 Days",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1400",
    highlights: [
      "Explore mountain villages",
      "Enjoy scenic train journeys",
      "Discover alpine lakes",
      "Experience mountain views",
    ],
  },

  santorini: {
    name: "Santorini",
    country: "Greece",
    description:
      "Fall in love with whitewashed buildings, blue domes and stunning Mediterranean views. Santorini offers a memorable island escape.",
    price: "$999",
    days: "4 Days",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1400",
    highlights: [
      "Explore Oia village",
      "Enjoy sunset viewpoints",
      "Visit beautiful beaches",
      "Discover local culture",
    ],
  },

  kyoto: {
    name: "Kyoto",
    country: "Japan",
    description:
      "Discover the traditional side of Japan through peaceful gardens, historic temples, beautiful streets and unforgettable cultural experiences.",
    price: "$1,099",
    days: "6 Days",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1400",
    highlights: [
      "Visit traditional temples",
      "Explore bamboo forests",
      "Walk through historic streets",
      "Experience Japanese culture",
    ],
  },

  "swiss-lake": {
    name: "Swiss Lake",
    country: "Switzerland",
    description:
      "Escape into peaceful lakeside landscapes surrounded by mountains, charming towns and beautiful natural scenery.",
    price: "$1,199",
    days: "5 Days",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1400",
    highlights: [
      "Explore lakeside towns",
      "Enjoy mountain scenery",
      "Take scenic walks",
      "Discover peaceful viewpoints",
    ],
  },

  maui: {
    name: "Maui",
    country: "Hawaii, USA",
    description:
      "Experience tropical landscapes, beautiful coastlines, scenic roads and lush nature on the incredible island of Maui.",
    price: "$1,399",
    days: "6 Days",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=1400",
    highlights: [
      "Explore tropical beaches",
      "Discover scenic coastlines",
      "Visit beautiful waterfalls",
      "Enjoy island adventures",
    ],
  },
};

function DestinationDetails() {
  const { slug } = useParams();
  const destination = slug ? destinationData[slug] : undefined;

  if (!destination) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#FFF8F0] px-5 text-center">
        <h1 className="text-4xl font-black text-[#263238]">
          Destination not found
        </h1>
        <p className="mt-3 text-gray-500">
          Sorry, we couldn't find this destination.
        </p>
        <Link
          to="/"
          className="mt-6 rounded-full bg-[#FF704F] px-7 py-3 font-bold text-white"
        >
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF8F0] text-[#263238]">
      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-5 py-6 md:px-12 lg:px-20">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF704F] text-white">
            <Plane size={22} />
          </div>
          <span className="text-2xl font-extrabold">
            travel<span className="text-[#FF704F]">ly.</span>
          </span>
        </Link>

        <Link
          to="/"
          className="flex items-center gap-2 text-sm font-bold transition hover:text-[#FF704F]"
        >
          <ArrowLeft size={18} />
          Back to explore
        </Link>
      </nav>

      {/* HERO IMAGE */}
      <section className="px-5 md:px-12 lg:px-20">
        <div className="relative h-[350px] overflow-hidden rounded-[2rem] md:h-[500px]">
          <img
            src={destination.image}
            alt={destination.name}
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          <div className="absolute bottom-8 left-7 text-white md:bottom-12 md:left-12">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-semibold backdrop-blur-md">
              <MapPin size={16} />
              {destination.country}
            </div>

            <h1 className="text-5xl font-black md:text-7xl">
              {destination.name}
              <span className="text-[#FF9A7F]">.</span>
            </h1>

            <div className="mt-4 flex items-center gap-2 text-sm">
              <Star size={17} fill="#FFD166" color="#FFD166" />
              {destination.rating} traveler rating
            </div>
          </div>
        </div>
      </section>

      {/* DETAILS */}
      <main className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:px-12 lg:grid-cols-[1fr_350px] lg:px-20">
        <div>
          <p className="text-sm font-extrabold uppercase tracking-widest text-[#FF704F]">
            DISCOVER YOUR NEXT ADVENTURE
          </p>

          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            A place worth exploring.
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-gray-500">
            {destination.description}
          </p>

          <div className="mt-12">
            <h3 className="text-2xl font-extrabold">
              What makes it special?
            </h3>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              {destination.highlights.map((highlight) => (
                <div
                  key={highlight}
                  className="flex items-center gap-3 rounded-2xl bg-white p-5 shadow-sm"
                >
                  <CheckCircle
                    size={21}
                    className="shrink-0 text-[#FF704F]"
                  />
                  <span className="font-semibold">{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* BOOKING CARD */}
        <aside>
          <div className="sticky top-8 rounded-3xl bg-white p-7 shadow-lg shadow-orange-100/50">
            <p className="text-sm font-semibold text-gray-400">
              Estimated starting price
            </p>

            <div className="mt-2 flex items-end gap-2">
              <h3 className="text-4xl font-black text-[#FF704F]">
                {destination.price}
              </h3>
              <span className="pb-1 text-sm text-gray-400">
                / person
              </span>
            </div>

            <div className="my-7 space-y-5 border-y border-gray-100 py-6">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm text-gray-500">
                  <CalendarDays size={18} />
                  Duration
                </span>
                <span className="font-bold">{destination.days}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm text-gray-500">
                  <Star size={18} />
                  Rating
                </span>
                <span className="font-bold">{destination.rating}/5</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm text-gray-500">
                  <MapPin size={18} />
                  Location
                </span>
                <span className="font-bold">{destination.country}</span>
              </div>
            </div>

            <Link
              to={`/plan-trip/${slug}`}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FF704F] px-6 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-[#ed6040]"
            >
              Plan your trip
              <ArrowRight size={19} />
            </Link>

            <p className="mt-4 text-center text-xs text-gray-400">
              Customize your dates, budget and travelers.
            </p>
          </div>
        </aside>
      </main>

      {/* FOOTER */}
      <footer className="mt-10 border-t border-gray-100 bg-white px-5 py-8 text-center md:px-12">
        <Link to="/" className="text-xl font-extrabold">
          travel<span className="text-[#FF704F]">ly.</span>
        </Link>
        <p className="mt-3 text-sm text-gray-400">
          Made for the love of travel. ✈️
        </p>
      </footer>
    </div>
  );
}

export default DestinationDetails;
