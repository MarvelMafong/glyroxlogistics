export default function LoadingState({ title = "Loading..." }) {
  return (
    <div className="card p-6">
      <div className="font-extrabold">{title}</div>
      <div className="mt-3 grid gap-2">
        <div className="h-3 bg-[color:var(--surface)] rounded-[6px]" />
        <div className="h-3 bg-[color:var(--surface)] rounded-[6px] w-5/6" />
        <div className="h-3 bg-[color:var(--surface)] rounded-[6px] w-4/6" />
      </div>
    </div>
  );
}
