import { useState, useEffect } from "react";
import { ResolutionForm } from "./components/ResolutionForm";
import { ResolutionCard } from "./components/ResolutionCard";
import { ResolutionDetail } from "./components/ResolutionDetail";
import { Stats } from "./components/Stats";
import { Sparkles } from "lucide-react";

export interface Resolution {
  id: string;
  title: string;
  description: string;
  category: string;
  progress: number;
  completed: boolean;
  createdAt: Date;
  startDate?: Date;
  endDate?: Date;
}

export default function App() {
  const [resolutions, setResolutions] = useState<Resolution[]>(
    () => {
      // Load from localStorage on initial render
      const saved = localStorage.getItem("resolutions-2026");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          // Convert date strings back to Date objects
          return parsed.map((res: any) => ({
            ...res,
            createdAt: new Date(res.createdAt),
            startDate: res.startDate
              ? new Date(res.startDate)
              : undefined,
            endDate: res.endDate
              ? new Date(res.endDate)
              : undefined,
          }));
        } catch {
          return [];
        }
      }
      return [];
    },
  );
  const [filter, setFilter] = useState<
    "all" | "active" | "completed"
  >("all");
  const [categoryFilter, setCategoryFilter] =
    useState<string>("all");
  const [selectedResolution, setSelectedResolution] =
    useState<Resolution | null>(null);

  // Save to localStorage whenever resolutions change
  useEffect(() => {
    localStorage.setItem(
      "resolutions-2026",
      JSON.stringify(resolutions),
    );
  }, [resolutions]);

  const addResolution = (
    resolution: Omit<
      Resolution,
      "id" | "createdAt" | "progress" | "completed"
    >,
  ) => {
    const newResolution: Resolution = {
      ...resolution,
      id: Math.random().toString(36).substr(2, 9),
      progress: 0,
      completed: false,
      createdAt: new Date(),
    };
    setResolutions([newResolution, ...resolutions]);
  };

  const updateResolution = (
    id: string,
    updates: Partial<Resolution>,
  ) => {
    setResolutions(
      resolutions.map((res) =>
        res.id === id ? { ...res, ...updates } : res,
      ),
    );
    if (selectedResolution?.id === id) {
      setSelectedResolution({
        ...selectedResolution,
        ...updates,
      });
    }
  };

  const updateProgress = (id: string, progress: number) => {
    setResolutions(
      resolutions.map((res) =>
        res.id === id
          ? { ...res, progress, completed: progress === 100 }
          : res,
      ),
    );
  };

  const deleteResolution = (id: string) => {
    setResolutions(resolutions.filter((res) => res.id !== id));
    if (selectedResolution?.id === id) {
      setSelectedResolution(null);
    }
  };

  const toggleComplete = (id: string) => {
    setResolutions(
      resolutions.map((res) =>
        res.id === id
          ? {
              ...res,
              completed: !res.completed,
              progress: !res.completed ? 100 : res.progress,
            }
          : res,
      ),
    );
  };

  // Get unique categories
  const categories = Array.from(
    new Set(resolutions.map((r) => r.category)),
  );

  const filteredResolutions = resolutions.filter((res) => {
    if (filter === "active" && res.completed) return false;
    if (filter === "completed" && !res.completed) return false;
    if (
      categoryFilter !== "all" &&
      res.category !== categoryFilter
    )
      return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50">
      <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-purple-600" />
            <h1 className="text-purple-900">
              2026 Resolutions
            </h1>
            <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-purple-600" />
          </div>
          <p className="text-purple-700 max-w-2xl mx-auto">
            Set your goals for the year and track your progress.
            Make 2026 your best year yet!
          </p>
        </div>

        {/* Stats */}
        <Stats resolutions={resolutions} />

        {/* Add Resolution Form */}
        <ResolutionForm onAdd={addResolution} />

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-4 border-b border-purple-200 overflow-x-auto">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 transition-colors whitespace-nowrap ${
              filter === "all"
                ? "text-purple-900 border-b-2 border-purple-600"
                : "text-purple-600 hover:text-purple-900"
            }`}
          >
            All ({resolutions.length})
          </button>
          <button
            onClick={() => setFilter("active")}
            className={`px-4 py-2 transition-colors whitespace-nowrap ${
              filter === "active"
                ? "text-purple-900 border-b-2 border-purple-600"
                : "text-purple-600 hover:text-purple-900"
            }`}
          >
            Active (
            {resolutions.filter((r) => !r.completed).length})
          </button>
          <button
            onClick={() => setFilter("completed")}
            className={`px-4 py-2 transition-colors whitespace-nowrap ${
              filter === "completed"
                ? "text-purple-900 border-b-2 border-purple-600"
                : "text-purple-600 hover:text-purple-900"
            }`}
          >
            Completed (
            {resolutions.filter((r) => r.completed).length})
          </button>
        </div>

        {/* Category Filter */}
        {categories.length > 0 && (
          <div className="mb-6">
            <label
              htmlFor="category-filter"
              className="block text-purple-900 mb-2"
            >
              Filter by Category
            </label>
            <select
              id="category-filter"
              value={categoryFilter}
              onChange={(e) =>
                setCategoryFilter(e.target.value)
              }
              className="w-full md:w-64 px-4 py-2 border border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white"
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Resolutions List */}
        {filteredResolutions.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-purple-100">
            <p className="text-purple-400">
              {filter === "all" &&
                categoryFilter === "all" &&
                "No resolutions yet. Start by adding your first goal!"}
              {filter === "active" &&
                "No active resolutions. All done!"}
              {filter === "completed" &&
                "No completed resolutions yet. Keep going!"}
              {categoryFilter !== "all" &&
                filter === "all" &&
                "No resolutions in this category."}
            </p>
          </div>
        ) : (
          <div className="grid gap-4 md:gap-6">
            {filteredResolutions.map((resolution) => (
              <ResolutionCard
                key={resolution.id}
                resolution={resolution}
                onUpdateProgress={updateProgress}
                onDelete={deleteResolution}
                onToggleComplete={toggleComplete}
                onClick={() =>
                  setSelectedResolution(resolution)
                }
              />
            ))}
          </div>
        )}
      </div>

      {/* Resolution Detail Modal */}
      {selectedResolution && (
        <ResolutionDetail
          resolution={selectedResolution}
          onClose={() => setSelectedResolution(null)}
          onUpdate={updateResolution}
          onDelete={deleteResolution}
        />
      )}
    </div>
  );
}