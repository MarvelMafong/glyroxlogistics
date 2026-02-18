import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { mockShipments } from "../../data/mockShipments";
import StatusPill from "../../components/shipments/StatusPill";
import { FaSearch, FaFilter } from "react-icons/fa";

export default function UserShipments() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return mockShipments.filter((s) => {
      const matchesQuery =
        !q ||
        s.trackingNumber.toLowerCase().includes(q) ||
        s.origin.toLowerCase().includes(q) ||
        s.destination.toLowerCase().includes(q) ||
        s.currentLocation.toLowerCase().includes(q);

      const matchesStatus = status === "All" ? true : s.status === status;

      return matchesQuery && matchesStatus;
    });
  }, [query, status]);

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-800">Shipments</h2>
          <p className="text-sm text-slate-500">
            View your shipments and open details.
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-72">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tracking, city, location..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <div className="relative w-full sm:w-48">
            <FaFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-200"
            >
              <option>All</option>
              <option>Delivered</option>
              <option>In Transit</option>
              <option>Pending</option>
            </select>
          </div>
        </div>
      </div>

      {/* Empty state */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
          <p className="text-slate-700 font-medium">No shipments found</p>
          <p className="text-sm text-slate-500 mt-1">
            Try a different search or filter.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden lg:block bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200">
              <p className="text-sm text-slate-600">
                Showing <span className="font-medium">{filtered.length}</span>{" "}
                shipment(s)
              </p>
            </div>

            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="text-left font-medium px-5 py-3">
                    Tracking #
                  </th>
                  <th className="text-left font-medium px-5 py-3">Status</th>
                  <th className="text-left font-medium px-5 py-3">Route</th>
                  <th className="text-left font-medium px-5 py-3">ETA</th>
                  <th className="text-left font-medium px-5 py-3">
                    Current Location
                  </th>
                </tr>
              </thead>

              <tbody>
                {filtered.map((s) => (
                  <tr
                    key={s.trackingNumber}
                    onClick={() =>
                      navigate(`/dashboard/shipments/${s.trackingNumber}`)
                    }
                    className="cursor-pointer hover:bg-slate-50 transition"
                  >
                    <td className="px-5 py-4 font-medium text-slate-800">
                      {s.trackingNumber}
                    </td>
                    <td className="px-5 py-4">
                      <StatusPill status={s.status} />
                    </td>
                    <td className="px-5 py-4 text-slate-700">
                      {s.origin} → {s.destination}
                    </td>
                    <td className="px-5 py-4 text-slate-700">{s.eta}</td>
                    <td className="px-5 py-4 text-slate-700">
                      {s.currentLocation}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="grid grid-cols-1 gap-4 lg:hidden">
            {filtered.map((s, idx) => (
              <motion.button
                key={s.trackingNumber}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.03 }}
                onClick={() =>
                  navigate(`/dashboard/shipments/${s.trackingNumber}`)
                }
                className="text-left bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-slate-500">Tracking</p>
                    <p className="font-semibold text-slate-800">
                      {s.trackingNumber}
                    </p>
                  </div>
                  <StatusPill status={s.status} />
                </div>

                <div className="mt-4 space-y-2 text-sm">
                  <p className="text-slate-700">
                    <span className="text-slate-500">Route:</span>{" "}
                    {s.origin} → {s.destination}
                  </p>
                  <p className="text-slate-700">
                    <span className="text-slate-500">ETA:</span> {s.eta}
                  </p>
                  <p className="text-slate-700">
                    <span className="text-slate-500">Now:</span>{" "}
                    {s.currentLocation}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
