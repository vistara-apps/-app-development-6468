import React, { useState } from 'react';
import { Heart, MapPin, Clock, Star, Share2, Zap } from 'lucide-react';
import Button from './Button';

const PetCard = ({ pet, variant = 'default', onApply, onSave, onShare, onBoost, isSaved = false }) => {
  const [isApplying, setIsApplying] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  
  const handleApply = async () => {
    setIsApplying(true);
    try {
      await onApply?.(pet);
    } finally {
      setIsApplying(false);
    }
  };
  
  const isCompact = variant === 'compact';
  
  return (
    <div className={`bg-app-surface rounded-app-lg shadow-app-card overflow-hidden transition-all duration-200 hover:shadow-lg animate-fade-in ${
      isCompact ? 'flex' : ''
    }`}>
      {/* Pet Image */}
      <div className={`relative ${isCompact ? 'w-24 h-24 flex-shrink-0' : 'aspect-square'}`}>
        <img
          src={pet.images[0]}
          alt={pet.name}
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
        )}
        
        {/* Match Score Badge */}
        {pet.matchScore && (
          <div className="absolute top-2 right-2 bg-app-accent text-white px-2 py-1 rounded-app-sm text-xs font-medium flex items-center space-x-1">
            <Star className="w-3 h-3" />
            <span>{Math.round(pet.matchScore)}%</span>
          </div>
        )}
        
        {/* Save Button */}
        <button
          onClick={() => onSave?.(pet)}
          className={`absolute top-2 left-2 p-1.5 rounded-full transition-colors ${
            isSaved ? 'bg-red-500 text-white' : 'bg-white/80 text-gray-600 hover:bg-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
        </button>
      </div>
      
      {/* Pet Info */}
      <div className={`p-4 ${isCompact ? 'flex-1' : ''}`}>
        <div className="space-y-2">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="app-heading text-lg">{pet.name}</h3>
              <p className="app-caption">{pet.breed} • {pet.age} years old</p>
            </div>
            
            {!isCompact && (
              <button
                onClick={() => onShare?.(pet)}
                className="p-2 text-app-text-secondary hover:text-app-primary hover:bg-gray-100 rounded-app-sm transition-colors"
              >
                <Share2 className="w-4 h-4" />
              </button>
            )}
          </div>
          
          {!isCompact && (
            <>
              <p className="app-body text-sm line-clamp-2">{pet.bio}</p>
              
              {/* Behavior Tags */}
              <div className="flex flex-wrap gap-2">
                {pet.behaviorProfile.goodWithKids && (
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-app-sm">
                    Good with kids
                  </span>
                )}
                {pet.behaviorProfile.goodWithPets && (
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-app-sm">
                    Good with pets
                  </span>
                )}
                <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-app-sm capitalize">
                  {pet.behaviorProfile.energyLevel} energy
                </span>
              </div>
            </>
          )}
          
          {/* Action Buttons */}
          <div className={`flex gap-2 pt-2 ${isCompact ? 'flex-col' : ''}`}>
            <Button
              variant="primary"
              size={isCompact ? 'sm' : 'md'}
              loading={isApplying}
              onClick={handleApply}
              className="flex-1"
            >
              Apply Now
            </Button>
            
            {!isCompact && onBoost && (
              <Button
                variant="secondary"
                size="md"
                onClick={() => onBoost(pet)}
                className="flex items-center space-x-1"
              >
                <Zap className="w-4 h-4" />
                <span>Boost ($0.50)</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PetCard;