"use client";

import { useState } from "react";

interface CreateChatRoomFormProps {
  onClose: () => void;
}

export function CreateChatRoomForm({ onClose }: CreateChatRoomFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    initialPrice: "",
    maxSupply: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement chat room creation logic
    console.log("Creating chat room:", formData);
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Create Chat Room</h2>
        <button
          onClick={onClose}
          className="text-muted hover:text-text transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-text mb-1">
            Room Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="input-field w-full"
            placeholder="Enter room name"
            required
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-text mb-1">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={3}
            className="input-field w-full resize-none"
            placeholder="Describe your chat room"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="initialPrice" className="block text-sm font-medium text-text mb-1">
              Initial Price (ETH)
            </label>
            <input
              type="number"
              id="initialPrice"
              name="initialPrice"
              value={formData.initialPrice}
              onChange={handleChange}
              step="0.001"
              min="0"
              className="input-field w-full"
              placeholder="0.01"
              required
            />
          </div>

          <div>
            <label htmlFor="maxSupply" className="block text-sm font-medium text-text mb-1">
              Max Supply
            </label>
            <input
              type="number"
              id="maxSupply"
              name="maxSupply"
              value={formData.maxSupply}
              onChange={handleChange}
              min="1"
              className="input-field w-full"
              placeholder="1000"
              required
            />
          </div>
        </div>

        <div className="flex space-x-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2 px-4 border border-gray-300 rounded-md text-text hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 btn-primary"
          >
            Create Room
          </button>
        </div>
      </form>
    </div>
  );
}
