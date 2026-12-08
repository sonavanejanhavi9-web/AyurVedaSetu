import React from 'react';
import { ShieldAlert, Info } from 'lucide-react';

interface SafetyNoticeProps {
  compact?: boolean;
}

export const SafetyNotice: React.FC<SafetyNoticeProps> = ({ compact = false }) => {
  if (compact) {
    return (
      <div className="bg-[#FAF4E6] border border-[#E2D2A5] rounded-lg p-3 text-xs text-[#5C4D2E] flex items-start gap-2.5">
        <Info className="w-4 h-4 text-[#B8860B] shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-[#3D321A]">Educational Notice:</span> AyurVedaSetu does not provide medical diagnosis, individual treatment, or dosage advice. Traditional texts and modern clinical trials are distinct domains. Consult a licensed healthcare practitioner for medical concerns.
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F2E4] border border-[#DECF9E] rounded-xl p-4 sm:p-5 text-[#4D3F22] shadow-xs my-4">
      <div className="flex items-start gap-3.5">
        <div className="p-2 bg-[#EFE3C3] rounded-lg text-[#996515] shrink-0 mt-0.5">
          <ShieldAlert className="w-5 h-5" />
        </div>
        <div className="space-y-1.5 text-sm leading-relaxed">
          <div className="font-semibold text-[#2E2413] tracking-tight">
            IKS Educational Platform & Medical Safety Notice
          </div>
          <p className="text-[#594B2E]">
            <strong>AyurVedaSetu is an educational platform for exploring traditional knowledge.</strong> It does not provide medical diagnosis, personalized treatment, or dosage advice. Traditional descriptions and modern clinical evidence are not interchangeable.
          </p>
          <p className="text-xs text-[#736342]">
            Do not discontinue or modify prescribed pharmaceutical medications based on this material. Natural substances possess potent pharmacological actions and require individualized clinical supervision. Consult a qualified healthcare professional for health symptoms.
          </p>
        </div>
      </div>
    </div>
  );
};
