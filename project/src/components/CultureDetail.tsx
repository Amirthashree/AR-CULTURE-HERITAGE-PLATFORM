import React, { Suspense } from 'react';
import { ArrowLeft, Clock, Sparkles, Eye, Star, Calendar } from 'lucide-react';
import { Culture } from '../types/culture';

interface CultureDetailProps {
  culture: Culture;
  onBack: () => void;
}

const ARModelViewer: React.FC<{ modelPath: string; cultureName: string }> = ({ modelPath, cultureName }) => {
  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 text-white shadow-2xl">
      <div className="text-center mb-6">
        <div className="w-20 h-20 mx-auto mb-4 bg-blue-500/20 rounded-full flex items-center justify-center">
          <Eye className="w-10 h-10 text-blue-400" />
        </div>
        <h3 className="text-2xl font-bold mb-2">AR Experience</h3>
        <p className="text-gray-300">Immersive 3D model of {cultureName}</p>
      </div>
      
      <div className="bg-gray-800/50 rounded-xl p-6 mb-6 min-h-[300px] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-blue-500/20 rounded-full flex items-center justify-center animate-pulse">
            <Eye className="w-8 h-8 text-blue-400" />
          </div>
          <p className="text-gray-400 mb-2">AR Model Loading...</p>
          <p className="text-sm text-gray-500">Model: {modelPath}</p>
        </div>
      </div>
      
      <div className="text-center">
        <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-full font-medium transition-colors">
          Launch AR Experience
        </button>
      </div>
    </div>
  );
};

export const CultureDetail: React.FC<CultureDetailProps> = ({ culture, onBack }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Header */}
      <div 
        className="relative h-96 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url(${culture.image})`,
        }}
      >
        <div className="absolute inset-0 flex flex-col justify-between p-8 text-white">
          <button
            onClick={onBack}
            className="self-start flex items-center gap-3 bg-white/20 backdrop-blur-md rounded-full px-6 py-3 hover:bg-white/30 transition-all duration-300 shadow-lg"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Cultures</span>
          </button>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div 
                className="w-6 h-6 rounded-full shadow-lg"
                style={{ backgroundColor: culture.primaryColor }}
              />
              <span className="text-lg opacity-90">{culture.region}</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">
              {culture.name}
            </h1>
            <p className="text-xl opacity-95 max-w-3xl leading-relaxed">
              {culture.description}
            </p>
            
            {/* Historical Period */}
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 w-fit">
              <Clock className="w-4 h-4" />
              <span className="text-sm">{culture.historicalPeriod}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* AR Model Viewer */}
          <div>
            <Suspense fallback={<div>Loading AR Experience...</div>}>
              <ARModelViewer modelPath={culture.arModelPath} cultureName={culture.name} />
            </Suspense>
          </div>

          {/* Culture Information */}
          <div className="space-y-8">
            {/* Highlights */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <Star className="w-6 h-6" style={{ color: culture.primaryColor }} />
                <h2 className="text-2xl font-bold text-gray-800">Cultural Highlights</h2>
              </div>
              <div className="space-y-4">
                {culture.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div 
                      className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                      style={{ backgroundColor: culture.primaryColor }}
                    />
                    <p className="text-gray-700 leading-relaxed">{highlight}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Traditions */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <Calendar className="w-6 h-6" style={{ color: culture.primaryColor }} />
                <h2 className="text-2xl font-bold text-gray-800">Key Traditions</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {culture.keyTraditions.map((tradition, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 text-sm font-medium rounded-full shadow-sm"
                    style={{ 
                      backgroundColor: culture.accentColor,
                      color: culture.primaryColor 
                    }}
                  >
                    {tradition}
                  </span>
                ))}
              </div>
            </div>

            {/* Modern Relevance */}
            <div 
              className="rounded-2xl p-8 text-white shadow-xl"
              style={{ background: `linear-gradient(135deg, ${culture.primaryColor}, ${culture.primaryColor}dd)` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="w-6 h-6" />
                <h2 className="text-2xl font-bold">Modern Relevance</h2>
              </div>
              <p className="text-lg opacity-95 leading-relaxed">
                {culture.modernRelevance}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};