import React from 'react';
import { StarRating } from '../ui/StarRating';

export function AverageRatingSummary({ reviews = [] }) {
  const count = reviews.length;

  // Calculate overall metrics
  const overallAvg = count > 0 
    ? (reviews.reduce((sum, r) => sum + parseFloat(r.overall_rating), 0) / count).toFixed(1)
    : '5.0';

  const averages = {
    taste: 0,
    service_speed: 0,
    hygiene: 0,
    staff_behaviour: 0,
    value_for_money: 0,
    packaging: 0,
  };

  if (count > 0) {
    reviews.forEach((r) => {
      averages.taste += r.taste_rating;
      averages.service_speed += r.service_speed_rating;
      averages.hygiene += r.hygiene_rating;
      averages.staff_behaviour += r.staff_behaviour_rating;
      averages.value_for_money += r.value_for_money_rating;
      averages.packaging += r.packaging_rating;
    });

    Object.keys(averages).forEach((k) => {
      averages[k] = (averages[k] / count).toFixed(1);
    });
  } else {
    // Default fallback values if no reviews exist
    Object.keys(averages).forEach((k) => {
      averages[k] = '5.0';
    });
  }

  const parameters = [
    { key: 'taste', label: 'Taste & Quality', value: averages.taste },
    { key: 'service_speed', label: 'Service Speed', value: averages.service_speed },
    { key: 'hygiene', label: 'Hygiene & Purity', value: averages.hygiene },
    { key: 'staff_behaviour', label: 'Staff Behaviour', value: averages.staff_behaviour },
    { key: 'value_for_money', label: 'Value for Money', value: averages.value_for_money },
    { key: 'packaging', label: 'Packaging Standards', value: averages.packaging },
  ];

  return (
    <div className="bg-[#141414] border border-[#B8860B]/20 p-6 md:p-8 flex flex-col md:flex-row gap-8 items-center mb-12">
      {/* Overall Score */}
      <div className="flex flex-col items-center justify-center text-center p-6 border border-[#B8860B]/15 bg-[#0A0A0A] w-full md:w-56 shrink-0 h-44">
        <span className="font-serif font-bold text-5xl md:text-6xl text-[#C9A227]">
          {overallAvg}
        </span>
        <StarRating rating={Math.round(parseFloat(overallAvg))} readOnly={true} size={16} className="my-2" />
        <span className="font-sans text-[10px] text-gray-500 uppercase tracking-widest">
          Based on {count} verified ratings
        </span>
      </div>

      {/* Parameter Bars Grid */}
      <div className="flex-grow w-full grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 font-sans text-xs">
        {parameters.map((p) => {
          const percentage = (parseFloat(p.value) / 5) * 100;
          return (
            <div key={p.key} className="flex flex-col">
              <div className="flex justify-between items-center mb-1 text-gray-300">
                <span className="font-semibold">{p.label}</span>
                <span className="text-[#C9A227] font-bold">{p.value} / 5</span>
              </div>
              <div className="w-full h-2 bg-[#0A0A0A] border border-[#B8860B]/15">
                <div 
                  className="h-full bg-[#C9A227] transition-all duration-500" 
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
