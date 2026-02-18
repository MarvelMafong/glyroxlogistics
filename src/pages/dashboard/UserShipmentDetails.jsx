import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowLeft } from "react-icons/fa";
import ShipmentMap from "../../components/map/ShipmentMap";
import StatusPill from "../../components/shipments/StatusPill";
import { mockShipments } from "../../data/mockShipments";

export default function UserShipmentDetails() {
  const { trackingNumber } = useParams();
  const navigate = useNavigate();

  const shipment = mockShipments.find(
    (s) => s.trackingNumber === trackingNumber
  );

  if (!shipment) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
        <p className="text-slate-700 font-medium text-sm">
          Shipment not found
        </p>

        <button
          onClick={() => navigate("/dashboard/shipments")}
          className="mt-4 text-sm text-blue-600 hover:underline"
        >
          Back to shipments
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900"
      >
        <FaArrowLeft /> Back
      </button>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-slate-800">
            Shipment Details
          </h2>
          <p className="text-sm text-slate-500">
            Tracking #{shipment.trackingNumber}
          </p>
        </div>

        <StatusPill status={shipment.status} />
      </div>

      {/* Summary + Map */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Summary */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <h3 className="font-medium text-slate-800 text-sm">
            Shipment Summary
          </h3>

          <div className="text-sm space-y-2 text-slate-700">
            <p>
              <span className="text-slate-500">Route:</span>{" "}
              {shipment.origin} → {shipment.destination}
            </p>
            <p>
              <span className="text-slate-500">Current location:</span>{" "}
              {shipment.currentLocation}
            </p>
            <p>
              <span className="text-slate-500">ETA:</span> {shipment.eta}
            </p>
            <p>
              <span className="text-slate-500">Shipment type:</span>{" "}
              {shipment.type}
            </p>
            <p>
              <span className="text-slate-500">Weight:</span>{" "}
              {shipment.weight}
            </p>
            <p>
              <span className="text-slate-500">Quantity:</span>{" "}
              {shipment.quantity}
            </p>
          </div>
        </div>

        {/* Live Map */}
        <div className="h-[320px] bg-white border border-slate-200 rounded-xl overflow-hidden">
          <ShipmentMap />
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <h3 className="font-medium text-slate-800 text-sm mb-4">
          Status History
        </h3>

        <div className="space-y-4">
          {shipment.history.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex gap-4"
            >
              <div className="mt-2 w-2 h-2 rounded-full bg-blue-500" />

              <div className="text-sm">
                <p className="font-medium text-slate-700">
                  {item.status}
                </p>
                <p className="text-slate-500">
                  {item.location} · {item.date}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
