import { motion } from "framer-motion";
import StatusCard from "../../components/dashboard/StatusCard";
import TrackForm from "../../components/dashboard/TrackForm";
import { FaCheckCircle, FaTruck, FaClock } from "react-icons/fa";

export default function UserOverview() {
  return (
    <div className="space-y-8">
      {/* Top intro */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-1"
      >
        <h2 className="text-xl font-semibold text-slate-800">
          Shipment Overview
        </h2>
        <p className="text-sm text-slate-500">
          Track, monitor, and manage your shipments in real time.
        </p>
      </motion.div>

      {/* Status cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <StatusCard
          title="Delivered"
          value="1"
          icon={FaCheckCircle}
          color="green"
        />
        <StatusCard
          title="In Transit"
          value="1"
          icon={FaTruck}
          color="blue"
        />
        <StatusCard
          title="Pending"
          value="1"
          icon={FaClock}
          color="amber"
        />
      </div>

      {/* Track form (always visible as agreed) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl border border-slate-200 shadow-sm p-5"
      >
        <h3 className="text-sm font-medium text-slate-700 mb-3">
          Track a new shipment
        </h3>
        <TrackForm />
      </motion.div>
    </div>
  );
}
