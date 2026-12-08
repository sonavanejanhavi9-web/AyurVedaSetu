import React, { useState } from 'react';
import { X, Send, CheckCircle2, MessageSquareText } from 'lucide-react';
import { db } from '../services/db';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  recordId?: string;
  recordTitle?: string;
}

export const FeedbackModal: React.FC<FeedbackModalProps> = ({ 
  isOpen, 
  onClose, 
  recordId, 
  recordTitle 
}) => {
  const [feedbackType, setFeedbackType] = useState<'Correction Suggestion' | 'Missing Reference' | 'Citation Query' | 'General Feedback'>('Correction Suggestion');
  const [message, setMessage] = useState('');
  const [userName, setUserName] = useState('');
  const [userRole, setUserRole] = useState('Student');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    db.submitFeedback({
      recordId,
      recordTitle: recordTitle || 'General Platform',
      feedbackType,
      message: message.trim(),
      userName: userName.trim() || 'Anonymous Scholar',
      userRole
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setMessage('');
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-[#FAF7F0] border border-[#D4C7A3] rounded-2xl max-w-lg w-full p-6 shadow-xl relative animate-in fade-in zoom-in-95 duration-150">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-[#7A7160] hover:text-[#26221D] hover:bg-[#EFE8D6] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-3">
            <div className="w-12 h-12 bg-[#E1EDDE] text-[#22633C] rounded-full mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-lg font-bold text-[#163826]">
              Feedback Recorded Successfully
            </h3>
            <p className="text-xs text-[#6B6255] max-w-sm mx-auto">
              Thank you for contributing to the academic integrity and scholarly precision of AyurVedaSetu.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-[#E6DCBA]">
              <div className="p-2 rounded-lg bg-[#EFE4C8] text-[#996515]">
                <MessageSquareText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#163826]">
                  Scholarly Feedback & Citation Review
                </h3>
                <p className="text-xs text-[#7A7160]">
                  Help maintain rigorous traditional knowledge documentation
                </p>
              </div>
            </div>

            {recordTitle && (
              <div className="text-xs p-2.5 bg-[#F2EADB] rounded-lg border border-[#E0D4BA] text-[#5A4F3B]">
                <span className="font-semibold text-[#30291D]">Regarding Entry:</span> {recordTitle}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#483F2F] mb-1">
                Feedback Type
              </label>
              <select
                value={feedbackType}
                onChange={(e) => setFeedbackType(e.target.value as any)}
                className="w-full text-xs p-2.5 rounded-lg border border-[#D9CDAE] bg-white text-[#2B2519] focus:outline-hidden focus:ring-1 focus:ring-[#163826]"
              >
                <option value="Correction Suggestion">Correction Suggestion (Text / Shloka interpretation)</option>
                <option value="Missing Reference">Report Missing Classical or Botanical Reference</option>
                <option value="Citation Query">Question Existing Citation or Page Number</option>
                <option value="General Feedback">General User Interface & Feature Suggestion</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#483F2F] mb-1">
                  Your Name (Optional)
                </label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="e.g., Scholar / Student"
                  className="w-full text-xs p-2.5 rounded-lg border border-[#D9CDAE] bg-white text-[#2B2519] focus:outline-hidden focus:ring-1 focus:ring-[#163826]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#483F2F] mb-1">
                  Role
                </label>
                <select
                  value={userRole}
                  onChange={(e) => setUserRole(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-lg border border-[#D9CDAE] bg-white text-[#2B2519] focus:outline-hidden focus:ring-1 focus:ring-[#163826]"
                >
                  <option value="Student">Engineering / IT Student</option>
                  <option value="Ayurveda Student / Vaidya">BAMS / Ayurveda Scholar</option>
                  <option value="Faculty / Evaluator">Faculty / Project Examiner</option>
                  <option value="Researcher">Botanical / Medical Researcher</option>
                  <option value="General Learner">General Learner</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#483F2F] mb-1">
                Detailed Feedback or Reference Correction *
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Provide specific classical text editions, chapter verses (Adhyaya/Shloka), botanical flora references, or typographical corrections..."
                className="w-full text-xs p-2.5 rounded-lg border border-[#D9CDAE] bg-white text-[#2B2519] focus:outline-hidden focus:ring-1 focus:ring-[#163826] leading-relaxed"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold rounded-lg text-[#5A503E] hover:bg-[#EFE7D5] transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#163826] text-[#FAF7F0] hover:bg-[#204F36] transition-colors shadow-2xs"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit to Academic Registry</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
