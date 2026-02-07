
import React from 'react';
import { MealInfo } from '../types';
import { cleanMenuString, formatDateString } from '../services/neisService';

interface MealCardProps {
  meal: MealInfo;
}

const MealCard: React.FC<MealCardProps> = ({ meal }) => {
  const menuItems = cleanMenuString(meal.DDISH_NM);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col hover:shadow-md transition-shadow">
      <div className="p-6 pb-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-slate-800">{formatDateString(meal.MLSV_YMD)}</h3>
          <span className="px-2.5 py-1 bg-green-50 text-green-600 text-xs font-bold rounded-lg border border-green-100">
            {meal.CAL_INFO}
          </span>
        </div>
        <div className="mb-6">
          <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-full border border-indigo-100">
            {meal.MMEAL_SC_NM}
          </span>
        </div>

        <div className="space-y-4">
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">오늘의 메뉴</h4>
            <ul className="space-y-1">
              {menuItems.map((item, idx) => (
                <li key={idx} className="text-slate-700 font-medium">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MealCard;
