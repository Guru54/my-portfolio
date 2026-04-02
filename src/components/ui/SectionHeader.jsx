export default function SectionHeader({ title, sub }) {
  return (
    <div className="mb-8">
      {sub && (
        <p className="text-xs font-semibold tracking-[0.15em] uppercase text-amber-500 mb-1">
          {sub}
        </p>
      )}
      <h2 className="font-serif text-3xl font-bold text-gray-900 dark:text-white">
        {title}
      </h2>
      <div className="mt-3 h-0.5 w-16 bg-amber-500 rounded-full" />
    </div>
  );
}