import { FiSearch } from "react-icons/fi";

export default function TrackForm() {
  return (
    <div className="bg-white border border-slate-200 rounded-md p-4">
      <h3 className="font-medium mb-3">Track a shipment</h3>

      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Enter tracking number (e.g. GRX-839201)"
          className="flex-1 border border-slate-300 rounded-md px-3 py-2 text-sm outline-none focus:border-blue-500"
        />

        <button className="px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-500 transition text-white flex items-center gap-2">
          <FiSearch />
          Track
        </button>
      </div>
    </div>
  );
}
