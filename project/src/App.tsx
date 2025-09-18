import React, { useState } from 'react';
import { HomePage } from './components/HomePage';
import { CultureDetail } from './components/CultureDetail';
import { cultures } from './data/cultures';
import { Culture } from './types/culture';

function App() {
  const [selectedCulture, setSelectedCulture] = useState<Culture | null>(null);

  const handleCultureSelect = (culture: Culture) => {
    setSelectedCulture(culture);
  };

  const handleBackToHome = () => {
    setSelectedCulture(null);
  };

  return (
    <div className="min-h-screen">
      {selectedCulture ? (
        <CultureDetail 
          culture={selectedCulture} 
          onBack={handleBackToHome}
        />
      ) : (
        <HomePage 
          cultures={cultures}
          onCultureSelect={handleCultureSelect}
        />
      )}
    </div>
  );
}

export default App;