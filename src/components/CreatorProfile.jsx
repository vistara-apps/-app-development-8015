import React from 'react';
import { MapPin, Users, Calendar } from 'lucide-react';

const CreatorProfile = ({ creator }) => {
  return (
    <div className="glass-card rounded-lg p-6">
      <div className="flex items-start space-x-4">
        <img
          src={creator.profilePicUrl}
          alt={creator.fName}
          className="w-16 h-16 rounded-full border-2 border-white/30"
        />
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-white mb-1">
            {creator.fName}
          </h1>
          <p className="text-white/70 mb-2">@{creator.fUsername}</p>
          <p className="text-white/60 text-sm mb-3">{creator.baseUrl}</p>
          
          <div className="flex items-center space-x-4 text-sm text-white/70">
            <div className="flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span>2.1k supporters</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>Creator since 2023</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-4 p-4 bg-white/10 rounded-lg">
        <p className="text-white/90 text-sm leading-relaxed">
          Creating amazing content and building a community together. 
          Thank you for your support on this incredible journey! 🚀
        </p>
      </div>
    </div>
  );
};

export default CreatorProfile;