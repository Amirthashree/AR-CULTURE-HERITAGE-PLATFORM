import React from 'react';
import { MapPin, Eye, Sparkles } from 'lucide-react';
import { Culture } from '../types/culture';

interface CultureCardProps {
  culture: Culture;
  onClick: (culture: Culture) => void;
}

export const CultureCard: React.FC<CultureCardProps> = ({ culture, onClick }) => {
  return (
    <div
      className="group relative overflow-hidden rounded-2xl cursor-pointer transform transition-all duration-500 hover:scale-105 hover:shadow-2xl bg-white"
      onClick={() => onClick(culture)}
    >
      <div className="relative h-80 overflow-hidden">
        <img
          src={culture.image}
          alt={culture.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
        
        {/* AR Model Indicator */}
        <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md rounded-full p-3 shadow-lg">
          <Eye className="w-5 h-5 text-white" />
        </div>
        
        {/* Culture indicator dot */}
        <div 
          className="absolute top-4 left-4 w-4 h-4 rounded-full shadow-lg"
          style={{ backgroundColor: culture.primaryColor }}
        />
        
        {/* Content overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="w-4 h-4 opacity-80" />
            <span className="text-sm opacity-90">{culture.region}</span>
          </div>
          <h3 className="text-2xl font-bold mb-3 group-hover:text-yellow-300 transition-colors">
            {culture.name}
          </h3>
          <p className="text-sm opacity-90 leading-relaxed mb-4">
            {culture.description}
          </p>
          
          {/* Historical Period */}
          <div className="flex items-center gap-2 text-xs opacity-75 mb-4">
            <Sparkles className="w-3 h-3" />
            <span>{culture.historicalPeriod}</span>
          </div>

          {/* View AR Model Button */}
          <div className="bg-white/20 backdrop-blur-md rounded-full px-4 py-2 text-center">
            <span className="text-sm font-medium">View AR Experience</span>
          </div>
        </div>
      </div>
      
      {/* Hover effect border */}
      <div 
        className="absolute inset-0 border-2 border-transparent group-hover:border-opacity-50 rounded-2xl transition-all duration-300"
        style={{ borderColor: culture.primaryColor }}
      />
    </div>
  );
};