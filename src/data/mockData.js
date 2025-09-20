export const mockPets = [
  {
    petId: "1",
    shelterId: "shelter1",
    name: "Charlie",
    species: "Dog",
    breed: "Golden Retriever",
    age: 3,
    gender: "Male",
    behaviorProfile: {
      energyLevel: "high",
      friendliness: "very-friendly",
      trainability: "excellent",
      goodWithKids: true,
      goodWithPets: true,
    },
    bio: "Charlie is a gentle giant who loves playing fetch and giving hugs. He's great with children and other pets, making him perfect for families.",
    images: ["https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=400&fit=crop"],
    videos: [],
    matchScore: 95,
  },
  {
    petId: "2",
    shelterId: "shelter1",
    name: "Luna",
    species: "Cat",
    breed: "Maine Coon",
    age: 2,
    gender: "Female",
    behaviorProfile: {
      energyLevel: "medium",
      friendliness: "friendly",
      trainability: "good",
      goodWithKids: true,
      goodWithPets: false,
    },
    bio: "Luna is an independent yet affectionate cat who enjoys quiet companionship and window watching. She prefers being the only pet.",
    images: ["https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=400&h=400&fit=crop"],
    videos: [],
    matchScore: 87,
  },
  {
    petId: "3",
    shelterId: "shelter2",
    name: "Max",
    species: "Dog",
    breed: "Labrador Mix",
    age: 5,
    gender: "Male",
    behaviorProfile: {
      energyLevel: "medium",
      friendliness: "very-friendly",
      trainability: "excellent",
      goodWithKids: true,
      goodWithPets: true,
    },
    bio: "Max is a calm, well-trained companion who loves walks and cuddles. Perfect for someone looking for a laid-back furry friend.",
    images: ["https://images.unsplash.com/photo-1551717743-49959800b1f6?w=400&h=400&fit=crop"],
    videos: [],
    matchScore: 92,
  },
];

export const mockShelters = [
  {
    shelterId: "shelter1",
    name: "Sunny Meadows Animal Rescue",
    location: "San Francisco, CA",
    contactInfo: "contact@sunnymeadows.org",
    bio: "A no-kill shelter dedicated to finding loving homes for every animal.",
  },
  {
    shelterId: "shelter2",
    name: "Happy Tails Sanctuary",
    location: "Oakland, CA",
    contactInfo: "info@happytails.org",
    bio: "Specializing in behavioral rehabilitation and special needs animals.",
  },
];

export const generateAIMatches = (preferences) => {
  // Simple AI matching algorithm based on preferences
  return mockPets
    .map(pet => ({
      ...pet,
      matchScore: calculateMatchScore(pet, preferences),
    }))
    .filter(pet => pet.matchScore > 70)
    .sort((a, b) => b.matchScore - a.matchScore);
};

const calculateMatchScore = (pet, preferences) => {
  let score = 80; // Base score
  
  if (preferences.species && pet.species.toLowerCase() === preferences.species.toLowerCase()) {
    score += 10;
  }
  
  if (preferences.energyLevel && pet.behaviorProfile.energyLevel === preferences.energyLevel) {
    score += 10;
  }
  
  if (preferences.hasKids && pet.behaviorProfile.goodWithKids) {
    score += 5;
  }
  
  if (preferences.hasOtherPets && pet.behaviorProfile.goodWithPets) {
    score += 5;
  }
  
  // Add some randomness to simulate AI
  score += Math.random() * 10 - 5;
  
  return Math.min(Math.max(score, 0), 100);
};