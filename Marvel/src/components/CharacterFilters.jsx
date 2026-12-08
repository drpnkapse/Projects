import { Search } from "lucide-react";

const CharacterFilters = ({
  search,
  setSearch,
  category,
  setCategory
}) => {

  const filters = [
    { label: "ALL CHARACTERS", value: "all" },
    { label: "HEROES", value: "hero" },
    { label: "VILLAINS", value: "villain" }
  ];

  return (

    <div className="flex flex-wrap items-center
    justify-between gap-6 border-y border-[#292C35]
    py-6">

      {/* Filter Buttons */}

      <div className="flex flex-wrap gap-2">

        {filters.map(filter => (

          <button

            key={filter.value}

            onClick={() => setCategory(filter.value)}

            className={`border px-5 py-3 text-[9px]
            tracking-wider transition-all duration-300
            ${
              category === filter.value
                ? "border-[#B51224] bg-[#B51224] text-white"
                : "border-[#292C35] bg-transparent text-[#92949C] hover:border-[#B51224] hover:text-white"
            }`}

          >

            {filter.label}

          </button>

        ))}

      </div>

      {/* Search */}

      <div className="flex w-full sm:w-[280px]
      items-center gap-3 border border-[#292C35]
      px-4 py-3 text-[#C6A45C]">

        <Search size={18} />

        <input

          type="text"

          placeholder="SEARCH CHARACTERS..."

          value={search}

          onChange={e => setSearch(e.target.value)}

          className="w-full min-w-0 bg-transparent
          text-[10px] tracking-wider text-white
          outline-none placeholder:text-[#70727B]"

        />

      </div>

    </div>

  );

};

export default CharacterFilters;