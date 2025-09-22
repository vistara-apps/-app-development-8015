import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Heart, MessageCircle } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const TipModal = () => {
  const { tipModal, setTipModal, addTip } = useApp();
  const { createSession } = usePaymentContext();
  const [amount, setAmount] = useState(tipModal.amount || '');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  if (!tipModal.isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!amount || amount <= 0) return;

    setLoading(true);
    try {
      // Process payment
      await createSession(amount);
      
      // Add tip to state
      addTip({
        amount: parseFloat(amount),
        message,
        goalId: tipModal.goalId
      });

      // Close modal and reset
      setTipModal({ isOpen: false, selectedTier: null });
      setAmount('');
      setMessage('');
    } catch (error) {
      console.error('Tip failed:', error);
      alert('Tip failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setTipModal({ isOpen: false, selectedTier: null });
    setAmount('');
    setMessage('');
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="glass-card rounded-lg w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-white/20">
          <h2 className="text-xl font-semibold text-white">Send a Tip</h2>
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4 text-white" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {tipModal.selectedTier && (
            <div className="p-4 bg-blue-500/20 rounded-lg border border-blue-400/30">
              <p className="text-blue-300 text-sm mb-1">Unlocking Tier {tipModal.selectedTier.level}</p>
              <p className="text-white">{tipModal.selectedTier.rewardDescription}</p>
            </div>
          )}

          <div>
            <label className="block text-white text-sm font-medium mb-2">
              Tip Amount ($)
            </label>
            <div className="relative">
              <Heart className="absolute left-3 top-3 w-5 h-5 text-white/60" />
              <input
                type="number"
                min="1"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount"
                className="w-full pl-10 pr-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>
            
            <div className="grid grid-cols-4 gap-2 mt-3">
              {[5, 10, 25, 50].map((presetAmount) => (
                <button
                  key={presetAmount}
                  type="button"
                  onClick={() => setAmount(presetAmount.toString())}
                  className="py-2 px-3 bg-white/10 hover:bg-white/20 text-white text-sm rounded border border-white/30 transition-colors"
                >
                  ${presetAmount}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-white text-sm font-medium mb-2">
              Personal Message (Optional)
            </label>
            <div className="relative">
              <MessageCircle className="absolute left-3 top-3 w-5 h-5 text-white/60" />
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Say something nice..."
                rows={3}
                className="w-full pl-10 pr-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
              />
            </div>
          </div>

          <div className="flex space-x-3">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 py-3 px-4 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !amount || amount <= 0}
              className="flex-1 py-3 px-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-all"
            >
              {loading ? 'Processing...' : `Tip $${amount || '0'}`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TipModal;