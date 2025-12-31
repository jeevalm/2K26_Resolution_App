import { useState } from 'react';
import { Trash2, CheckCircle2, Circle, Edit2, Check, X } from 'lucide-react';
import type { Resolution } from '../App';

interface ResolutionCardProps {
  resolution: Resolution;
  onUpdateProgress: (id: string, progress: number) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
  onClick: () => void;
}

const categoryColors: Record<string, string> = {
  'Health & Fitness': 'bg-green-100 text-green-800',
  'Career & Education': 'bg-blue-100 text-blue-800',
  'Personal Growth': 'bg-purple-100 text-purple-800',
  'Relationships': 'bg-pink-100 text-pink-800',
  'Finance': 'bg-emerald-100 text-emerald-800',
  'Hobbies & Creativity': 'bg-orange-100 text-orange-800',
  'Other': 'bg-gray-100 text-gray-800',
};

export function ResolutionCard({ 
  resolution, 
  onUpdateProgress, 
  onDelete,
  onToggleComplete,
  onClick 
}: ResolutionCardProps) {
  const [isEditingProgress, setIsEditingProgress] = useState(false);
  const [tempProgress, setTempProgress] = useState(resolution.progress);

  const handleProgressUpdate = () => {
    onUpdateProgress(resolution.id, tempProgress);
    setIsEditingProgress(false);
  };

  const handleProgressCancel = () => {
    setTempProgress(resolution.progress);
    setIsEditingProgress(false);
  };

  const handleCardClick = (e: React.MouseEvent) => {
    // Don't open detail if clicking on interactive elements
    if (
      (e.target as HTMLElement).closest('button') || 
      (e.target as HTMLElement).closest('input')
    ) {
      return;
    }
    onClick();
  };

  return (
    <div 
      onClick={handleCardClick}
      className={`bg-white rounded-xl shadow-md border-2 transition-all cursor-pointer ${
        resolution.completed ? 'border-green-300 bg-green-50/30' : 'border-purple-100 hover:shadow-lg'
      }`}
    >
      <div className="p-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <button
                onClick={() => onToggleComplete(resolution.id)}
                className="flex-shrink-0 transition-colors"
              >
                {resolution.completed ? (
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                ) : (
                  <Circle className="w-6 h-6 text-purple-400 hover:text-purple-600" />
                )}
              </button>
              <h3 className={`flex-1 ${resolution.completed ? 'line-through text-gray-500' : 'text-purple-900'}`}>
                {resolution.title}
              </h3>
            </div>
            {resolution.description && (
              <p className="text-gray-600 ml-9">{resolution.description}</p>
            )}
          </div>
          <button
            onClick={() => onDelete(resolution.id)}
            className="flex-shrink-0 p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            aria-label="Delete resolution"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>

        <div className="ml-9 space-y-3">
          <span className={`inline-block px-3 py-1 rounded-full text-sm ${
            categoryColors[resolution.category] || categoryColors['Other']
          }`}>
            {resolution.category}
          </span>

          {/* Progress Bar */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-700">Progress</span>
              {!isEditingProgress ? (
                <div className="flex items-center gap-2">
                  <span className={resolution.completed ? 'text-green-600' : 'text-purple-600'}>
                    {resolution.progress}%
                  </span>
                  {!resolution.completed && (
                    <button
                      onClick={() => setIsEditingProgress(true)}
                      className="p-1 hover:bg-purple-50 rounded transition-colors"
                      aria-label="Edit progress"
                    >
                      <Edit2 className="w-4 h-4 text-purple-600" />
                    </button>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={tempProgress}
                    onChange={(e) => setTempProgress(Math.min(100, Math.max(0, parseInt(e.target.value) || 0)))}
                    className="w-16 px-2 py-1 border border-purple-300 rounded text-center focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <span className="text-purple-600">%</span>
                  <button
                    onClick={handleProgressUpdate}
                    className="p-1 hover:bg-green-50 rounded transition-colors"
                    aria-label="Save progress"
                  >
                    <Check className="w-4 h-4 text-green-600" />
                  </button>
                  <button
                    onClick={handleProgressCancel}
                    className="p-1 hover:bg-red-50 rounded transition-colors"
                    aria-label="Cancel edit"
                  >
                    <X className="w-4 h-4 text-red-600" />
                  </button>
                </div>
              )}
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  resolution.completed ? 'bg-green-500' : 'bg-purple-600'
                }`}
                style={{ width: `${resolution.progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}