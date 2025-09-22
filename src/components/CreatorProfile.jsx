import { useState } from 'react';
import { MessageCircle, Gift, Target, Star } from 'lucide-react';
import TipButton from './TipButton';
import ShoutOutForm from './ShoutOutForm';

export default function CreatorProfile({ creator }) {
  const [showShoutOut, setShowShoutOut] = useState(false);
  const [userTipTotal, setUserTipTotal] = useState(25); // Mock user's total tips to this creator

  const handleTipSuccess = (amount) => {
    setUserTipTotal(prev => prev + amount);
    // Here you would typically update the creator's goals and notify them
    console.log(`Tip of $${amount} successful!`);
  };

  const handleShoutOut = ({ message, tipAmount }) => {
    setUserTipTotal(prev => prev + tipAmount);
    console.log('Shout-out sent:', { message, tipAmount });
  };

  return (
    <div className="space-y-6">
      {/* Creator Info */}
      <div className="gradient-card rounded-lg p-6">
        <div className="flex items-center space-x-4 mb-4">
          <img 
            src={creator.profilePicUrl} 
            alt={creator.fName}
            className="w-16 h-16 rounded-full border-2 border-white/30"
          />
          <div className="flex-1">
            <h2 className="text-white text-xl font-bold">{creator.fName}</h2>
            <p className="text-white/80">@{creator.fUsername}</p>
            <p className="text-white/60 text-sm">{creator.baseUrl}</p>
          </div>
          <div className="text-right">
            <div className="text-white text-lg font-bold">${userTipTotal}</div>
            <div className="text-white/70 text-sm">Your total tips</div>
          </div>
        </div>
        
        {/* Quick tip buttons */}
        <div className="flex flex-wrap gap-2 mb-4">
          <TipButton variant="primary" amount={5} onTipSuccess={handleTipSuccess} />
          <TipButton variant="primary" amount={25} onTipSuccess={handleTipSuccess} />
          <TipButton variant="primary" amount={50} onTipSuccess={handleTipSuccess} />
          <TipButton variant="primary" amount={100} onTipSuccess={handleTipSuccess} />
        </div>
        
        {/* Action buttons */}
        <div className="flex space-x-3">
          <button
            onClick={() => setShowShoutOut(true)}
            className="flex-1 bg-white/20 text-white px-4 py-2 rounded-md font-semibold hover:bg-white/30 transition-colors flex items-center justify-center space-x-2 border border-white/30"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send Shout-out</span>
          </button>
          
          <button className="flex-1 bg-white text-primary px-4 py-2 rounded-md font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2">
            <Gift className="w-4 h-4" />
            <span>View Rewards</span>
          </button>
        </div>
      </div>

      <ShoutOutForm
        isVisible={showShoutOut}
        onClose={() => setShowShoutOut(false)}
        onSubmit={handleShoutOut}
      />
    </div>
  );
}