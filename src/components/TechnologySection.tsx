
type Technology = {
  id: string;
  name: string;
  icon: string;
  description: string;
  category: string;
  difficulty: string;
  rating: number;
  badge?: string;
};

interface TechnologySectionProps {
  tech: Technology;
  onAdd: (technology: Technology) => void;
  isAdded: boolean;
}

const TechnologySection = ({
  tech,
  onAdd,
  isAdded,
}: TechnologySectionProps) => {
  return (
    <div className="group flex min-h-[225px] flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-md">

      {/* Card Header */}
      <div className="flex items-center justify-between">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50">
          <img
            src={tech.icon}
            alt={tech.name}
            className="h-6 w-6 object-contain"
          />
        </div>

        {tech.badge && (
          <span className="rounded-full bg-blue-50 px-2 py-1 text-[9px] font-semibold text-blue-600">
            {tech.badge}
          </span>
        )}
      </div>

      {/* Card Content */}
      <div className="mt-3">
        <h3 className="text-sm font-bold text-slate-900">
          {tech.name}
        </h3>

        <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
          {tech.description}
        </p>
      </div>

      {/* Card Footer */}
      <div className="mt-auto">
        <div className="mt-4 flex items-center justify-between gap-1">
          <div className="flex items-center gap-1.5">
            <span className="rounded bg-slate-100 px-2 py-1 text-[9px] font-medium text-slate-600">
              {tech.category}
            </span>

            <span className="text-[9px] text-slate-500">
              {tech.difficulty}
            </span>
          </div>

          <span className="shrink-0 text-[10px] font-semibold text-amber-500">
            ★ {tech.rating}
          </span>
        </div>

        {/* Add to Stack Button */}
        <button
          type="button"
          onClick={() => onAdd(tech)}
          disabled={isAdded}
          className={`mt-3 w-full rounded-md px-3 py-2 text-[11px] font-semibold text-white transition-all duration-300 ${
            isAdded
              ? "cursor-not-allowed bg-green-600"
              : "bg-slate-950 hover:bg-indigo-600"
          }`}
        >
          {isAdded ? "✓ Added to Stack" : "Add to Stack"}
        </button>
      </div>
    </div>
  );
};

export default TechnologySection;
