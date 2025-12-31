import { useState } from 'react';
import { X, Calendar, Edit2, Check, Trash2 } from 'lucide-react';
import type { Resolution } from '../App';

interface ResolutionDetailProps {
  resolution: Resolution;
  onClose: () => void;
  onUpdate: (id: string, updates: Partial<Resolution>) => void;
  onDelete: (id: string) => void;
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

export function ResolutionDetail({ resolution, onClose, onUpdate, onDelete }: ResolutionDetailProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(resolution.title);
  const [editedDescription, setEditedDescription] = useState(resolution.description);
  const [editedStartDate, setEditedStartDate] = useState(
    resolution.startDate ? resolution.startDate.toISOString().split('T')[0] : ''
  );
  const [editedEndDate, setEditedEndDate] = useState(
    resolution.endDate ? resolution.endDate.toISOString().split('T')[0] : ''
  );

  const handleSave = () => {
    onUpdate(resolution.id, {
      title: editedTitle,
      description: editedDescription,
      startDate: editedStartDate ? new Date(editedStartDate) : undefined,
      endDate: editedEndDate ? new Date(editedEndDate) : undefined,
    });
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this resolution?')) {
      onDelete(resolution.id);
      onClose();
    }
  };

  const formatDate = (date?: Date) => {
    if (!date) return 'Not set';
    return new Date(date).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getDaysRemaining = () => {
    if (!resolution.endDate) return null;
    const today = new Date();
    const end = new Date(resolution.endDate);
    const diffTime = end.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysRemaining = getDaysRemaining();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={onClose}>
      <div 
        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-purple-100 p-6 flex items-center justify-between">
          <h2 className="text-purple-900">Resolution Details</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-purple-50 rounded-lg transition-colors"
            aria-label="Close"
          >
            <X className="w-6 h-6 text-purple-600" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Status Badge */}
          <div className="flex items-center gap-3 flex-wrap">
            {resolution.completed && (
              <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full flex items-center gap-2">
                <Check className="w-4 h-4" />
                Completed
              </span>
            )}
            <span className={`px-4 py-2 rounded-full ${
              categoryColors[resolution.category] || categoryColors['Other']
            }`}>
              {resolution.category}
            </span>
            {daysRemaining !== null && !resolution.completed && (
              <span className={`px-4 py-2 rounded-full ${
                daysRemaining < 0 ? 'bg-red-100 text-red-800' :
                daysRemaining < 7 ? 'bg-yellow-100 text-yellow-800' :
                'bg-blue-100 text-blue-800'
              }`}>
                {daysRemaining < 0 ? `${Math.abs(daysRemaining)} days overdue` :
                 daysRemaining === 0 ? 'Due today' :
                 `${daysRemaining} days remaining`}
              </span>
            )}
          </div>

          {/* Title */}
          {isEditing ? (
            <div>
              <label className="block text-purple-900 mb-2">Title</label>
              <input
                type="text"
                value={editedTitle}
                onChange={(e) => setEditedTitle(e.target.value)}
                className="w-full px-4 py-2 border border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          ) : (
            <h3 className="text-purple-900">{resolution.title}</h3>
          )}

          {/* Description */}
          {isEditing ? (
            <div>
              <label className="block text-purple-900 mb-2">Description</label>
              <textarea
                value={editedDescription}
                onChange={(e) => setEditedDescription(e.target.value)}
                rows={4}
                className="w-full px-4 py-2 border border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              />
            </div>
          ) : (
            <div>
              <h4 className="text-purple-900 mb-2">Description</h4>
              <p className="text-gray-600">
                {resolution.description || 'No description provided'}
              </p>
            </div>
          )}

          {/* Progress */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-purple-900">Progress</h4>
              <span className={`${resolution.completed ? 'text-green-600' : 'text-purple-600'}`}>
                {resolution.progress}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  resolution.completed ? 'bg-green-500' : 'bg-purple-600'
                }`}
                style={{ width: `${resolution.progress}%` }}
              />
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="text-purple-900 mb-2 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Start Date
              </h4>
              {isEditing ? (
                <input
                  type="date"
                  value={editedStartDate}
                  onChange={(e) => setEditedStartDate(e.target.value)}
                  className="w-full px-4 py-2 border border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              ) : (
                <p className="text-gray-600">{formatDate(resolution.startDate)}</p>
              )}
            </div>

            <div>
              <h4 className="text-purple-900 mb-2 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Target End Date
              </h4>
              {isEditing ? (
                <input
                  type="date"
                  value={editedEndDate}
                  onChange={(e) => setEditedEndDate(e.target.value)}
                  min={editedStartDate || undefined}
                  className="w-full px-4 py-2 border border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              ) : (
                <p className="text-gray-600">{formatDate(resolution.endDate)}</p>
              )}
            </div>
          </div>

          {/* Created Date */}
          <div>
            <h4 className="text-purple-900 mb-2">Created</h4>
            <p className="text-gray-600">{formatDate(resolution.createdAt)}</p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-purple-100">
            {isEditing ? (
              <>
                <button
                  onClick={handleSave}
                  className="flex-1 py-3 px-4 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <Check className="w-5 h-5" />
                  Save Changes
                </button>
                <button
                  onClick={() => {
                    setIsEditing(false);
                    setEditedTitle(resolution.title);
                    setEditedDescription(resolution.description);
                    setEditedStartDate(resolution.startDate ? resolution.startDate.toISOString().split('T')[0] : '');
                    setEditedEndDate(resolution.endDate ? resolution.endDate.toISOString().split('T')[0] : '');
                  }}
                  className="flex-1 py-3 px-4 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex-1 py-3 px-4 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <Edit2 className="w-5 h-5" />
                  Edit Resolution
                </button>
                <button
                  onClick={handleDelete}
                  className="py-3 px-4 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <Trash2 className="w-5 h-5" />
                  Delete
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
