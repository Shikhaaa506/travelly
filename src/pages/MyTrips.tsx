
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plane,
  MapPin,
  CalendarDays,
  Users,
  Wallet,
  Trash2,
  ArrowLeft,
  Compass,
  Plus,
} from "lucide-react";

type Trip = {
  id: string;
  destination: string;
  country: string;
  startDate: string;
  endDate: string;
  travelers: number;
  budget: number;
};

function MyTrips() {
  const [trips, setTrips] = useState<Trip[]>([]);

  useEffect(() => {
    const savedTrips = localStorage.getItem("travelly-trips");

    if (savedTrips) {
      try {
        setTrips(JSON.parse(savedTrips));
      } catch {
        setTrips([]);
      }
    }
  }, []);

  const deleteTrip = (id: string) => {
    const updatedTrips = trips.filter((trip) => trip.id !== id);

    setTrips(updatedTrips);
    localStorage.setItem("travelly-trips", JSON.stringify(updatedTrips));
  };

  const formatDate = (date: string) => {
    if (!date) return "Not selected";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0] text-[#263238]">
      <nav className="flex items-center justify-between bg-white px-6 py-5 shadow-sm md:px-12 lg:px-20">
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
          <ArrowLeft size={17} />
          Back to Explore
        </Link>
      </nav>

      <main className="mx-auto max-w-6xl px-5 py-14 md:px-10 md:py-20">
        <div className="mb-12">
          <p className="mb-3 text-sm font-extrabold uppercase tracking-widest text-[#FF704F]">
            YOUR TRAVEL COLLECTION
          </p>

          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <h1 className="text-4xl font-black tracking-tight md:text-5xl">
                My Trips<span className="text-[#FF704F]">.</span>
              </h1>

              <p className="mt-4 text-gray-500">
                All your planned adventures, in one place.
              </p>
            </div>

            <div className="rounded-2xl bg-white px-5 py-3 shadow-sm">
              <p className="text-xs font-semibold text-gray-400">
                TOTAL TRIPS
              </p>
              <p className="text-2xl font-black text-[#FF704F]">
                {trips.length}
              </p>
            </div>
          </div>
        </div>

        {trips.length === 0 ? (
          <div className="rounded-3xl bg-white px-6 py-20 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#FFF2EB] text-[#FF704F]">
              <Compass size={38} />
            </div>

            <h2 className="mt-6 text-2xl font-extrabold">
              No trips planned yet
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-500">
              Your next adventure is waiting. Explore destinations and start
              planning your first trip!
            </p>

            <Link
              to="/"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#FF704F] px-7 py-4 font-bold text-white transition hover:bg-[#f45b3b]"
            >
              <Plus size={18} />
              Explore destinations
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {trips.map((trip) => (
              <article
                key={trip.id}
                className="overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between bg-[#263238] px-6 py-5 text-white">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
                      YOUR NEXT ADVENTURE
                    </p>

                    <h2 className="mt-2 text-2xl font-extrabold">
                      {trip.destination}
                    </h2>

                    <p className="mt-1 flex items-center gap-1 text-sm text-white/70">
                      <MapPin size={14} />
                      {trip.country}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/10 p-3">
                    <Plane size={25} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-5 p-6">
                  <div>
                    <p className="flex items-center gap-2 text-xs font-semibold text-gray-400">
                      <CalendarDays size={15} />
                      START DATE
                    </p>
                    <p className="mt-2 font-bold">
                      {formatDate(trip.startDate)}
                    </p>
                  </div>

                  <div>
                    <p className="flex items-center gap-2 text-xs font-semibold text-gray-400">
                      <CalendarDays size={15} />
                      END DATE
                    </p>
                    <p className="mt-2 font-bold">
                      {formatDate(trip.endDate)}
                    </p>
                  </div>

                  <div>
                    <p className="flex items-center gap-2 text-xs font-semibold text-gray-400">
                      <Users size={15} />
                      TRAVELLERS
                    </p>
                    <p className="mt-2 font-bold">
                      {trip.travelers} {trip.travelers === 1 ? "Person" : "People"}
                    </p>
                  </div>

                  <div>
                    <p className="flex items-center gap-2 text-xs font-semibold text-gray-400">
                      <Wallet size={15} />
                      BUDGET
                    </p>
                    <p className="mt-2 font-bold">
                      ${Number(trip.budget).toLocaleString("en-US")}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-gray-100 px-6 py-4">
                  <span className="text-xs font-semibold text-gray-400">
                    Saved in your trips
                  </span>

                  <button
                    onClick={() => deleteTrip(trip.id)}
                    className="flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-bold text-red-500 transition hover:bg-red-100"
                  >
                    <Trash2 size={15} />
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      <footer className="mt-10 bg-white px-6 py-7 text-center text-sm text-gray-400">
        © 2026 Travelly. Made for the love of travel. ✈️
      </footer>
    </div>
  );
}

export default MyTrips;
