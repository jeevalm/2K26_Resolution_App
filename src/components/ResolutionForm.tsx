import { useState } from 'react';
import { Plus } from 'lucide-react';

interface ResolutionFormProps {
  onAdd: (resolution: { 
    title: string; 
    description: string; 
    category: string;
    startDate?: Date;
    endDate?: Date;
  }) => void;
}

const categories = [
  'Health & Fitness',
  'Career & Education',
  'Personal Growth',
  'Relationships',
  'Finance',
  'Hobbies & Creativity',
  'Other',
];

export function ResolutionForm({ onAdd }: ResolutionFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAdd({
      title: title.trim(),
      description: description.trim(),
      category,
      startDate: startDate ? new Date(startDate) : undefined,
      endDate: endDate ? new Date(endDate) : undefined,
    });

    setTitle('');
    setDescription('');
    setCategory(categories[0]);
    setStartDate('');
    setEndDate('');
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="w-full mb-8 py-4 px-6 bg-purple-600 hover:bg-purple-700 text-white rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-purple-200"
      >
        <Plus className="w-5 h-5" />
        Add New Resolution
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mb-8 bg-white rounded-xl shadow-lg border border-purple-100 p-6">
      <h2 className="text-purple-900 mb-4">Create New Resolution</h2>
      
      <div className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-purple-900 mb-2">
            Resolution Title *
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Exercise 3 times a week"
            className="w-full px-4 py-2 border border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-purple-900 mb-2">
            Description
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add more details about your goal..."
            rows={3}
            className="w-full px-4 py-2 border border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
          />
        </div>

        <div>
          <label htmlFor="category" className="block text-purple-900 mb-2">
            Category
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-2 border border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="startDate" className="block text-purple-900 mb-2">
              Start Date
            </label>
            <input
              id="startDate"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-4 py-2 border border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label htmlFor="endDate" className="block text-purple-900 mb-2">
              Target End Date
            </label>
            <input
              id="endDate"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              min={startDate || undefined}
              className="w-full px-4 py-2 border border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>
      </div>

      <div className="flex gap-3 mt-6">
        <button
          type="submit"
          className="flex-1 py-2 px-4 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
        >
          Add Resolution
        </button>
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="flex-1 py-2 px-4 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}