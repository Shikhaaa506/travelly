
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Users,
  Wallet,
  MapPin,
  Plane,
  CheckCircle,
} from "lucide-react";

const destinations: Record<string, { name: string; country: string }> = {
  bali: { name: "Bali", country: "Indonesia" },
  "swiss-alps": { name: "Swiss Alps", country: "Switzerland" },
  santorini: { name: "Santorini", country: "Greece" },
  kyoto: { name: "Kyoto", country: "Japan" },
  "swiss-lake": { name: "Swiss Lake", country: "Switzerland" },
  maui: { name: "Maui", country: "Hawaii, USA" },
};

function TripPlanner() {
  const { slug } = useParams();
  const destination = slug ? destinations[slug] : undefined;

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [travelers, setTravelers] = useState("2");
  const [budget, setBudget] = useState("50000");
  const [created, setCreated] = useState(false);

  if (!destination) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FFF8F0]">
        <h1 className="text-3xl font-bold text-[#263238]">
          Destination not found
        </h1>
        <Link to="/" className="mt-5 text-[#FF704F]">
          Back to home
        </Link>
      </div>
    );
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setCreated(true);
  }

  return (
    <div className="min-h-screen bg-[#FFF8F0] px-5 py-8 md:px-12">
      <div className="mx-auto max-w-3xl">
        <Link
          to={`/destination/${slug}`}
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#263238] hover:text-[#FF704F]"
        >
          <ArrowLeft size={18} />
          Back to destination
        </Link>

        <div className="mb-8">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#FF704F]">
            Your next adventure
          </p>
          <h1 className="text-4xl font-extrabold text-[#263238] md:text-5xl">
            Plan your trip<span className="text-[#FF704F]">.</span>
          </h1>
          <p className="mt-3 text-gray-500">
            Customize your journey to {destination.name},{" "}
            {destination.country}.
          </p>
        </div>

        {created ? (
          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <CheckCircle className="text-green-600" size={32} />
              <h2 className="text-2xl font-bold text-[#263238]">
                Your trip is planned!
              </h2>
            </div>

            <div className="space-y-4 rounded-2xl bg-[#FFF8F0] p-5 text-[#263238]">
              <p><strong>Destination:</strong> {destination.name}</p>
              <p><strong>Start date:</strong> {startDate}</p>
              <p><strong>End date:</strong> {endDate}</p>
              <p><strong>Travelers:</strong> {travelers}</p>
              <p><strong>Budget:</strong> ₹{Number(budget).toLocaleString("en-IN")}</p>
            </div>

            <p className="mt-5 text-sm text-gray-500">
              This is a local trip preview. Your trip has not been saved to an account yet.
            </p>

            <button
              onClick={() => setCreated(false)}
              className="mt-6 rounded-full bg-[#FF704F] px-7 py-3 font-bold text-white hover:bg-[#ed6040]"
            >
              Edit my trip
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="space-y-7 rounded-3xl bg-white p-6 shadow-sm md:p-9"
          >
            <div>
              <label className="mb-2 flex items-center gap-2 font-bold text-[#263238]">
                <MapPin size={18} className="text-[#FF704F]" />
                Destination
              </label>
              <div className="rounded-xl bg-[#FFF8F0] px-4 py-4 font-semibold text-[#263238]">
                {destination.name}, {destination.country}
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 flex items-center gap-2 font-bold text-[#263238]">
                  <CalendarDays size={18} className="text-[#FF704F]" />
                  Start date
                </label>
                <input
                  type="date"
                  required
                  min={new Date().toISOString().split("T")[0]}
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 p-4 outline-none focus:border-[#FF704F]"
                />
              </div>

              <div>
                <label className="mb-2 flex items-center gap-2 font-bold text-[#263238]">
                  <CalendarDays size={18} className="text-[#FF704F]" />
                  End date
                </label>
                <input
                  type="date"
                  required
                  min={startDate || new Date().toISOString().split("T")[0]}
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 p-4 outline-none focus:border-[#FF704F]"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 font-bold text-[#263238]">
                <Users size={18} className="text-[#FF704F]" />
                Number of travelers
              </label>
              <select
                value={travelers}
                onChange={(e) => setTravelers(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white p-4 outline-none focus:border-[#FF704F]"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => (
                  <option key={number} value={number}>
                    {number} {number === 1 ? "Traveler" : "Travelers"}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 font-bold text-[#263238]">
                <Wallet size={18} className="text-[#FF704F]" />
                Total trip budget (₹)
              </label>
              <input
                type="number"
                min="1"
                required
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full rounded-xl border border-gray-200 p-4 outline-none focus:border-[#FF704F]"
                placeholder="Enter your budget"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FF704F] py-4 font-bold text-white transition hover:bg-[#ed6040]"
            >
              <Plane size={19} />
              Create my trip
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default TripPlanner;
