
import React from 'react';
import { EDUCATION_OFFICES } from '../constants';
import { SearchParams } from '../types';

interface SearchFormProps {
  params: SearchParams;
  onChange: (updates: Partial<SearchParams>) => void;
  onSearch: () => void;
  isLoading: boolean;
}

const SearchForm: React.FC<SearchFormProps> = ({ params, onChange, onSearch, isLoading }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch();
  };

  const isButtonDisabled = isLoading || !params.officeCode || !params.schoolName.trim();

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-8 -mt-12 mb-8 max-w-6xl mx-auto border border-slate-100 grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700 block">교육청 선택</label>
        <select
          className={`w-full h-12 px-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${!params.officeCode ? 'text-slate-400 bg-slate-50' : 'text-slate-900 bg-white'}`}
          value={params.officeCode}
          onChange={(e) => onChange({ officeCode: e.target.value })}
        >
          <option value="" disabled>교육청을 선택하세요</option>
          {EDUCATION_OFFICES.map((office) => (
            <option key={office.code} value={office.code}>
              {office.name}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700 block">학교명 입력</label>
        <input
          type="text"
          placeholder="검색할 학교명을 입력하세요"
          className="w-full h-12 px-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all bg-white"
          value={params.schoolName}
          onChange={(e) => onChange({ schoolName: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700 block">조회 기간</label>
        <div className="flex items-center gap-2">
          <input
            type="date"
            className="w-full h-12 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all bg-white text-sm"
            value={params.startDate}
            onChange={(e) => onChange({ startDate: e.target.value })}
          />
          <span className="text-slate-400">~</span>
          <input
            type="date"
            className="w-full h-12 px-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all bg-white text-sm"
            value={params.endDate}
            onChange={(e) => onChange({ endDate: e.target.value })}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isButtonDisabled}
        className={`h-12 w-full font-bold rounded-xl shadow-md flex items-center justify-center gap-2 transition-all active:scale-95 ${
          isButtonDisabled 
          ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none' 
          : 'bg-indigo-600 hover:bg-indigo-700 text-white'
        }`}
      >
        {isLoading ? (
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            급식 조회하기
          </>
        )}
      </button>
    </form>
  );
};

export default SearchForm;
