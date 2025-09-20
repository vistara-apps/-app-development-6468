import React, { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import AppShell from './components/AppShell';
import AgentChat from './components/AgentChat';
import MatchResults from './components/MatchResults';
import ApplicationStatus from './components/ApplicationStatus';
import Button from './components/Button';
import { usePaymentContext } from './hooks/usePaymentContext';
import { generateAIMatches, mockPets, mockShelters } from './data/mockData';
import { Sparkles, Heart, FileText, Zap, Share2 } from 'lucide-react';

function App() {
  const { isConnected } = useAccount();
  const { createSession, walletConnected } = usePaymentContext();
  
  const [currentView, setCurrentView] = useState('onboarding');
  const [userPreferences, setUserPreferences] = useState(null);
  const [matches, setMatches] = useState([]);
  const [savedPets, setSavedPets] = useState([]);
  const [applications, setApplications] = useState([]);
  const [boostedProfile, setBoostedProfile] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  useEffect(() => {
    // Check if user has existing preferences
    const savedPrefs = localStorage.getItem('pawsitive-preferences');
    if (savedPrefs) {
      const prefs = JSON.parse(savedPrefs);
      setUserPreferences(prefs);
      setMatches(generateAIMatches(prefs));
      setCurrentView('matches');
    }
  }, []);
  
  const handleOnboardingComplete = (preferences) => {
    setUserPreferences(preferences);
    localStorage.setItem('pawsitive-preferences', JSON.stringify(preferences));
    
    // Generate AI matches
    const aiMatches = generateAIMatches(preferences);
    setMatches(aiMatches);
    setCurrentView('matches');
  };
  
  const handleApplyToPet = async (pet) => {
    if (!isConnected) {
      alert('Please connect your wallet to apply for pets');
      return;
    }
    
    const newApplication = {
      applicationId: Date.now().toString(),
      petId: pet.petId,
      petName: pet.name,
      petImage: pet.images[0],
      userId: 'current-user',
      status: 'pending',
      applicationDate: new Date().toISOString(),
      notes: 'Application submitted successfully',
    };
    
    setApplications(prev => [...prev, newApplication]);
    alert(`Application submitted for ${pet.name}! The shelter will review it soon.`);
  };
  
  const handleSavePet = (pet) => {
    setSavedPets(prev => {
      const isAlreadySaved = prev.some(saved => saved.petId === pet.petId);
      if (isAlreadySaved) {
        return prev.filter(saved => saved.petId !== pet.petId);
      } else {
        return [...prev, pet];
      }
    });
  };
  
  const handleSharePet = (pet) => {
    if (navigator.share) {
      navigator.share({
        title: `Meet ${pet.name}!`,
        text: `Check out this adorable ${pet.breed} looking for a home: ${pet.bio}`,
        url: window.location.href,
      });
    } else {
      // Fallback for browsers without native sharing
      const text = `Meet ${pet.name}! This adorable ${pet.breed} is looking for a loving home. ${pet.bio}`;
      navigator.clipboard.writeText(`${text}\n\n${window.location.href}`);
      alert('Pet profile copied to clipboard!');
    }
  };
  
  const handleBoostProfile = async (pet) => {
    if (!walletConnected) {
      alert('Please connect your wallet to boost your profile');
      return;
    }
    
    try {
      setIsLoading(true);
      await createSession('$0.50');
      setBoostedProfile(true);
      alert('Profile boosted! You\'ll have higher priority in AI matching for the next 24 hours.');
      
      // Simulate improved matches after boost
      setTimeout(() => {
        const boostedMatches = generateAIMatches(userPreferences).map(match => ({
          ...match,
          matchScore: Math.min(match.matchScore + 10, 100)
        }));
        setMatches(boostedMatches);
      }, 1000);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const renderCurrentView = () => {
    switch (currentView) {
      case 'onboarding':
        return (
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="app-display text-4xl sm:text-5xl mb-4">
                Find Your Perfect
                <span className="text-app-primary"> Furry Friend</span>
              </h1>
              <p className="app-body text-lg text-app-text-secondary max-w-xl mx-auto">
                Our AI-powered matching system connects you with pets that perfectly fit your lifestyle and preferences.
              </p>
            </div>
            
            <AgentChat
              variant="withInput"
              onComplete={handleOnboardingComplete}
              className="animate-slide-up"
            />
          </div>
        );
        
      case 'matches':
        return (
          <div className="space-y-8">
            {/* Boost Banner */}
            {boostedProfile && (
              <div className="bg-gradient-to-r from-app-accent to-green-500 text-white p-4 rounded-app-lg">
                <div className="flex items-center space-x-2">
                  <Zap className="w-5 h-5" />
                  <span className="font-medium">Profile Boosted!</span>
                  <span className="text-sm opacity-90">Higher priority matching active for 24 hours</span>
                </div>
              </div>
            )}
            
            <MatchResults
              matches={matches}
              onApply={handleApplyToPet}
              onSave={handleSavePet}
              onShare={handleSharePet}
              onBoost={handleBoostProfile}
              savedPets={savedPets}
            />
          </div>
        );
        
      case 'applications':
        return <ApplicationStatus applications={applications} />;
        
      case 'saved':
        return (
          <div className="space-y-6">
            <h2 className="app-heading flex items-center space-x-2">
              <Heart className="w-6 h-6 text-red-500" />
              <span>Saved Pets</span>
            </h2>
            
            {savedPets.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {savedPets.map((pet) => (
                  <div key={pet.petId} className="bg-app-surface rounded-app-lg shadow-app-card overflow-hidden">
                    <div className="aspect-square">
                      <img
                        src={pet.images[0]}
                        alt={pet.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="app-heading text-lg mb-2">{pet.name}</h3>
                      <p className="app-caption mb-3">{pet.breed} • {pet.age} years old</p>
                      <div className="flex gap-2">
                        <Button
                          variant="primary"
                          onClick={() => handleApplyToPet(pet)}
                          className="flex-1"
                        >
                          Apply Now
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => handleSavePet(pet)}
                        >
                          <Heart className="w-4 h-4 fill-current text-red-500" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="app-heading mb-2">No Saved Pets</h3>
                <p className="app-body text-app-text-secondary">
                  Save pets you're interested in to view them here later.
                </p>
                <Button
                  variant="primary"
                  onClick={() => setCurrentView('matches')}
                  className="mt-4"
                >
                  Browse Pets
                </Button>
              </div>
            )}
          </div>
        );
        
      default:
        return null;
    }
  };
  
  return (
    <AppShell>
      {/* Navigation Tabs */}
      {currentView !== 'onboarding' && (
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 p-1 bg-gray-100 rounded-app-lg">
            <button
              onClick={() => setCurrentView('matches')}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-app-md text-sm font-medium transition-all ${
                currentView === 'matches'
                  ? 'bg-app-primary text-white shadow-sm'
                  : 'text-app-text-secondary hover:text-app-text-primary'
              }`}
            >
              <Sparkles className="w-4 h-4 inline mr-2" />
              Matches
            </button>
            <button
              onClick={() => setCurrentView('applications')}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-app-md text-sm font-medium transition-all ${
                currentView === 'applications'
                  ? 'bg-app-primary text-white shadow-sm'
                  : 'text-app-text-secondary hover:text-app-text-primary'
              }`}
            >
              <FileText className="w-4 h-4 inline mr-2" />
              Applications ({applications.length})
            </button>
            <button
              onClick={() => setCurrentView('saved')}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-app-md text-sm font-medium transition-all ${
                currentView === 'saved'
                  ? 'bg-app-primary text-white shadow-sm'
                  : 'text-app-text-secondary hover:text-app-text-primary'
              }`}
            >
              <Heart className="w-4 h-4 inline mr-2" />
              Saved ({savedPets.length})
            </button>
          </div>
        </div>
      )}
      
      {/* Main Content */}
      {renderCurrentView()}
      
      {/* Restart Button */}
      {currentView !== 'onboarding' && (
        <div className="text-center mt-12 pt-8 border-t border-gray-200">
          <Button
            variant="outline"
            onClick={() => {
              setCurrentView('onboarding');
              setUserPreferences(null);
              setMatches([]);
              localStorage.removeItem('pawsitive-preferences');
            }}
          >
            Start Over
          </Button>
        </div>
      )}
    </AppShell>
  );
}

export default App;