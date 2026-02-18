import { motion } from "framer-motion";

const styles = {
  green: {
    bg: "from-green-50 to-green-100",
    icon: "text-green-600 bg-green-100",
  },
  blue: {
    bg: "from-blue-50 to-blue-100",
    icon: "text-blue-600 bg-blue-100",
  },
  amber: {
    bg: "from-amber-50 to-amber-100",
    icon: "text-amber-600 bg-amber-100",
  },
};

export default function StatusCard({ title, value, icon: Icon, color }) {
  const c = styles[color];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300 }}
      className={`rounded-xl border border-slate-200 bg-gradient-to-br ${c.bg} p-5 shadow-sm`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-600">{title}</p>
          <p className="text-2xl font-semibold text-slate-800">{value}</p>
        </div>

        <div
          className={`h-11 w-11 rounded-lg flex items-center justify-center ${c.icon}`}
        >
          <Icon size={18} />
        </div>
      </div>
    </motion.div>
  );
}
