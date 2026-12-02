
import { use, useState } from "react";
import toast from "react-hot-toast";

import AllCards from "./AllCards";
import YourStack from "./YourStack";

interface Technology {
  id: string;
  name: string;
  icon: string;
  description: string;
  category: string;
  difficulty: string;
  rating: number;
  badge?: string;
}

interface MainLayoutProps {
  dataPromise: Promise<Technology[]>;
}

const MainLayout = ({ dataPromise }: MainLayoutProps) => {
  const allCards = use(dataPromise);

  const [selectedTechnologies, setSelectedTechnologies] =
    useState<Technology[]>([]);

  // Add technology
  const handleAdd = (technology: Technology) => {
    const alreadySelected = selectedTechnologies.some(
      (item) => item.id === technology.id
    );

    if (alreadySelected) {
      toast.error("This technology is already in your stack!");
      return;
    }

    setSelectedTechnologies((previous) => [
      ...previous,
      technology,
    ]);

    toast.success(`${technology.name} added to your stack!`);
  };

  // Remove one technology
  const handleRemove = (id: string) => {
    setSelectedTechnologies((previous) =>
      previous.filter((item) => item.id !== id)
    );

    toast.success("Technology removed!");
  };

  // Remove all technologies
  const handleRemoveAll = () => {
    setSelectedTechnologies([]);
    toast.success("Your stack has been cleared!");
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">

        {/* Technology Section */}
        <div className="lg:col-span-9">
          <AllCards
            allCards={allCards}
            selectedTechnologies={selectedTechnologies}
            onAdd={handleAdd}
          />
        </div>

        {/* Your Stack Sidebar */}
        <div className="lg:col-span-3">
          <YourStack
            selectedTechnologies={selectedTechnologies}
            onRemove={handleRemove}
            onRemoveAll={handleRemoveAll}
          />
        </div>

      </div>
    </div>
  );
};

export default MainLayout;
