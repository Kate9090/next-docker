// src/components/Filter.tsx
import React from 'react';

type FilterProps = {
  options: string[];
  selected: string;
  onSelect: (value: string) => void;
};

export const Filter: React.FC<FilterProps> = ({ options, selected, onSelect }) => {
  return (
    <div className="filter">
      {options.map(option => (
        <button
          key={option}
          className={selected === option ? 'active' : ''}
          onClick={() => onSelect(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
};
