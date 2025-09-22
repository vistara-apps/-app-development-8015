import { useState } from 'react';
import { MessageCircle, Send } from 'lucide-react';

export default function ShoutOutForm({ onSubmit, isVisible, onClose }) {
  const [message, setMessage] = useState('');
  const [tipAmount, setTipAmount] = useState(25);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ message, tipAmount });
    setMessage('');
    onClose();
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="gradient-card rounded-lg p-6 w-full max-w-md">
        <div className="flex items-center space-x-2 mb-4">
          <MessageCircle className="w-5 h-5 text-white" />
          <h3 className="text-white font-semibold text-lg">Send a Shout-out</h3>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-white/80 text-sm block mb-2">Your message</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Thank you for the amazing content! Keep up the great work..."
              className="w-full p-3 rounded-md bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
              rows="3"
              required
            />
          </div>
          
          <div>
            <label className="text-white/80 text-sm block mb-2">Tip amount</label>
            <select
              value={tipAmount}
              onChange={(e) => setTipAmount(Number(e.target.value))}
              className="w-full p-3 rounded-md bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              <option value={5}>$5</option>
              <option value={25}>$25</option>
              <option value={50}>$50</option>
              <option value={100}>$100</option>
            </select>
          </div>
          
          <div className="flex space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 rounded-md bg-white/20 text-white hover:bg-white/30 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 rounded-md bg-white text-primary font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2"
            >
              <Send className="w-4 h-4" />
              <span>Send Tip</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}