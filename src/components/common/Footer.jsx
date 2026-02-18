export default function Footer() {
  return (
    <footer className="px-6 py-4 text-sm text-slate-400 border-t border-white/5">
      <div className="flex flex-col md:flex-row justify-between gap-2">
        <span>© {new Date().getFullYear()} Glyrox. All rights reserved.</span>
        <span>Need help? Contact support</span>
      </div>
    </footer>
  );
}
