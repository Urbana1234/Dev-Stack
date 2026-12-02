
import TechnologySection from "./TechnologySection";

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

interface AllCardsProps {
  allCards: Technology[];
  selectedTechnologies: Technology[];
  onAdd: (technology: Technology) => void;
}

const AllCards = ({
  allCards,
  selectedTechnologies,
  onAdd,
}: AllCardsProps) => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
        Explore the <span className="text-pink-500">Technologies</span>
      </h1>

      <p className="mt-3 text-sm text-gray-500">
        Pick technologies to build your perfect stack.
      </p>

      <section className="w-full bg-white py-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {allCards.map((card) => {
            const isAdded = selectedTechnologies.some(
              (item) => item.id === card.id
            );

            return (
              <TechnologySection
                key={card.id}
                tech={card}
                onAdd={onAdd}
                isAdded={isAdded}
              />
            );
          })}

        </div>
      </section>
    </div>
  );
};

export default AllCards;
