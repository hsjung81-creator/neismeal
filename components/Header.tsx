
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-indigo-600 text-white pt-10 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-white/20 p-2 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">학교 급식 정보 조회</h1>
        </div>
        <p className="text-indigo-100 text-lg">전국의 학교 식단을 날짜별로 간편하게 확인해보세요.</p>
      </div>
    </header>
  );
};

export default Header;
