import React from "react";
import { X, FileText } from "lucide-react";

const SessionNotesModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center px-4">
      <div className="w-full max-w-[760px] bg-white rounded-xl shadow-2xl overflow-hidden animate-fadeIn">
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#edf1ed]">
          <h2 className="text-[28px] font-semibold text-[#24312d]">
            Session Notes
          </h2>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#98a19b] hover:bg-[#f7f9f7] transition"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6">
          {/* Session Card */}
          <div className="border border-[#edf1ed] rounded-xl p-5 flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <img
                src="https://i.pravatar.cc/100?img=32"
                alt="doctor"
                className="w-14 h-14 rounded-full object-cover"
              />

              <div>
                <h4 className="text-[18px] font-semibold text-[#24312d]">
                  Initial Assessment
                </h4>

                <p className="text-[13px] text-[#98a19b] mt-1">
                  Dr. Emily Chen • Oct 12, 2024 • 10:00 AM
                </p>
              </div>
            </div>

            <div className="w-10 h-10 rounded-full bg-[#f7fcf8] flex items-center justify-center">
              <FileText size={18} className="text-[#58b96a]" />
            </div>
          </div>

          {/* Consultation Summary */}
          <div className="mb-7">
            <div className="flex items-center gap-2 mb-3">
              <FileText size={15} className="text-[#58b96a]" />

              <h3 className="text-[15px] font-semibold text-[#24312d]">
                Consultation Summary
              </h3>
            </div>

            <p className="text-[14px] leading-7 text-[#7d8882]">
              Patient has maintained a consistent calorie deficit over the past
              month and shows excellent progress toward weight management goals.
              Digestion has improved significantly since removing dairy from the
              diet. Energy levels during afternoon hours are stable.
            </p>
          </div>

          {/* Recommendations */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#58b96a]" />
              <h3 className="text-[15px] font-semibold text-[#24312d]">
                Key Recommendations
              </h3>
            </div>

            <ul className="space-y-4">
              {[
                "Continue current macro split (40% Protein, 30% Carbs, 30% Fats).",
                "Introduce a daily probiotic supplement with breakfast to further aid digestion.",
                "Aim for 3 liters of water per day, particularly focusing on hydration around workout sessions.",
                "Increase dietary fiber intake to 25g daily using leafy greens and chia seeds.",
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex gap-3 text-[14px] text-[#7d8882] leading-6"
                >
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#58b96a]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[#edf1ed] px-6 py-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 h-[42px] rounded-lg border border-[#dfe5df] text-[14px] text-[#24312d] hover:bg-[#f7f9f7] transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default SessionNotesModal;