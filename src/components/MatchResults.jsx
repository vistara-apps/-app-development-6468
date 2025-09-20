import React, { useState } from 'react';
import { Sparkles, Filter, SortAsc } from 'lucide-react';
import PetCard from './PetCard';
import Button from './Button';

const MatchResults = ({ matches, onApply, onSave, onShare, onBoost, savedPets = [] }) => {
  const [sortBy, setSortBy] = useState('match');
  const [filterSpecies, setFilterSpecies] = useState('all');
  
  const sortedMatches = [...matches].sort((a, b) => {
    switch (sortBy) {
      case 'match':
        return b.matchScore - a.matchScore;
      case 'age':
        return a.age - b.age;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });
  
  const filteredMatches = sortedMatches.filter(pet => 
    filterSpecies === 'all' || pet.species.toLowerCase() === filterSpecies
  );
  
  if (!matches.length) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
          <Sparkles className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="app-heading mb-2">No matches found</h3>
        <p className="app-body text-app-text-secondary">
          Try adjusting your preferences or check back later for new pets.
        </p>
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      {/* Results Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="app-heading flex items-center space-x-2">
            <Sparkles className="w-6 h-6 text-app-accent" />
            <span>Your Perfect Matches</span>
          </h2>
          <p className="app-caption">{filteredMatches.length} pets found</p>
        </div>
        
        {/* Filters */}
        <div className="flex flex-wrap gap-2">
          <select
            value={filterSpecies}
            onChange={(e) => setFilterSpecies(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-app-md text-sm focus:outline-none focus:ring-2 focus:ring-app-primary"
          >
            <option value="all">All Species</option>
            <option value="dog">Dogs</option>
            <option value="cat">Cats</option>
          </select>
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-app-md text-sm focus:outline-none focus:ring-2 focus:ring-app-primary"
          >
            <option value="match">Best Match</option>
            <option value="age">Age</option>
            <option value="name">Name</option>
          </select>
        </div>
      </div>
      
      {/* Match Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredMatches.map((pet) => (
          <PetCard
            key={pet.petId}
            pet={pet}
            onApply={onApply}
            onSave={onSave}
            onShare={onShare}
            onBoost={onBoost}
            isSaved={savedPets.some(saved => saved.petId === pet.petId)}
          />
        ))}
      </div>
      
      {filteredMatches.length === 0 && matches.length > 0 && (
        <div className="text-center py-8">
          <p className="app-body text-app-text-secondary">
            No pets match your current filters. Try adjusting them above.
          </p>
        </div>
      )}
    </div>
  );
};

export default MatchResults;