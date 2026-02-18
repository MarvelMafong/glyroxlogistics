export default function ErrorState({ title = "Something went wrong", subtitle = "Please try again." }) {
  return (
    <div className="card p-8">
      <div className="text-lg font-extrabold">{title}</div>
      <div className="mt-2 text-sm muted">{subtitle}</div>
    </div>
  );
}
