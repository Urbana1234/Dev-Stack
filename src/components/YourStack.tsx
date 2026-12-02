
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

interface YourStackProps {
  selectedTechnologies: Technology[];
  onRemove: (id: string) => void;
  onRemoveAll: () => void;
}

const YourStack = ({
  selectedTechnologies,
  onRemove,
  onRemoveAll,
}: YourStackProps) => {
  return (
    <aside className="h-fit rounded-2xl border border-slate-100 bg-white p-5 shadow-sm lg:sticky lg:top-24">

      {/* Heading */}
      <div className="mb-5">
        <h2 className="text-lg font-bold text-slate-900">
          Your Stack
        </h2>

        <p className="mt-1 text-sm text-slate-400">
          {selectedTechnologies.length === 0
            ? "No technologies selected yet."
            : `${selectedTechnologies.length} Technology Selected`}
        </p>
      </div>

      {/* Empty State */}
      {selectedTechnologies.length === 0 ? (

        <div className="flex min-h-[130px] items-center justify-center rounded-xl border border-dashed border-blue-200 px-4 py-8">
          <p className="text-sm text-slate-400">
            Your stack is empty.
          </p>
        </div>

      ) : (

        /* Selected Technologies */
        <div className="space-y-2">

          {selectedTechnologies.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-3"
            >

              {/* Technology Icon */}
              <img
                src={item.icon}
                alt={item.name}
                className="h-9 w-9 shrink-0 object-contain"
              />

              {/* Technology Name and Category */}
              <div className="min-w-0 flex-1">
                <h3 className="text-xs font-bold text-slate-800">
                  {item.name}
                </h3>

                <p className="text-[10px] text-slate-400">
                  {item.category}
                </p>
              </div>

              {/* Remove Button */}
              <button
                type="button"
                onClick={() => onRemove(item.id)}
                aria-label={`Remove ${item.name}`}
                className="text-2xl leading-none text-slate-400 transition hover:text-red-500"
              >
                ×
              </button>

            </div>
          ))}

        </div>
      )}

      {/* Remove All Button */}
      <button
        type="button"
        onClick={onRemoveAll}
        disabled={selectedTechnologies.length === 0}
        className="mt-8 w-full rounded-lg border border-red-200 py-2.5 text-sm font-semibold text-red-500 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Remove All
      </button>

    </aside>
  );
};

export default YourStack;


