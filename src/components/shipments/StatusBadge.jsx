export default function StatusBadge({ status }) {
  const map = {
    "Pending": "bg-slate-100 text-slate-700",
    "Processing": "bg-blue-50 text-blue-700",
    "In Transit": "bg-amber-50 text-amber-700",
    "At Customs": "bg-purple-50 text-purple-700",
    "Out for Delivery": "bg-teal-50 text-teal-700",
    "Delivered": "bg-green-50 text-green-700",
    "Delayed": "bg-red-50 text-red-700",
  };

  const cls = map[status] || "bg-slate-100 text-slate-700";

  return (
    <span className={`inline-flex items-center px-2 py-1 text-xs font-bold rounded-[6px] ${cls}`}>
      {status}
    </span>
  );
}
