
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import SearchForm from './components/SearchForm';
import MealCard from './components/MealCard';
import { SearchParams, MealInfo, SchoolInfo } from './types';
import { fetchSchoolInfo, fetchMealInfo } from './services/neisService';

const App: React.FC = () => {
  const [params, setParams] = useState<SearchParams>({
    officeCode: '', // Changed from 'B10' to empty string
    schoolName: '',
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  });

  const [meals, setMeals] = useState<MealInfo[]>([]);
  const [selectedSchool, setSelectedSchool] = useState<SchoolInfo | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleParamsChange = (updates: Partial<SearchParams>) => {
    setParams((prev) => ({ ...prev, ...updates }));
  };

  const handleSearch = async () => {
    if (!params.officeCode) {
      alert('교육청을 선택해주세요.');
      return;
    }
    if (!params.schoolName.trim()) {
      alert('학교명을 입력해주세요.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setMeals([]);

    try {
      // Step 1: Find school code
      const schools = await fetchSchoolInfo(params.officeCode, params.schoolName);
      if (schools.length === 0) {
        setError('해당하는 학교를 찾을 수 없습니다.');
        setIsLoading(false);
        return;
      }

      const school = schools[0]; // Take the first exact/relevant match
      setSelectedSchool(school);

      // Step 2: Fetch meals
      const mealData = await fetchMealInfo(
        params.officeCode,
        school.SD_SCHUL_CODE,
        params.startDate,
        params.endDate
      );

      if (mealData.length === 0) {
        setError('선택한 기간에 등록된 급식 정보가 없습니다.');
      } else {
        setMeals(mealData);
      }
    } catch (err) {
      setError('데이터를 불러오는 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col pb-20">
      <Header />
      
      <main className="px-4">
        <SearchForm 
          params={params} 
          onChange={handleParamsChange} 
          onSearch={handleSearch} 
          isLoading={isLoading} 
        />

        <div className="max-w-6xl mx-auto w-full">
          {selectedSchool && (
            <div className="bg-indigo-50 border border-indigo-100 rounded-xl px-4 py-3 mb-8 flex items-center gap-3">
              <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <p className="text-indigo-900 font-bold">
                현재 선택된 학교: <span className="underline decoration-indigo-300 underline-offset-4">{selectedSchool.SCHUL_NM}</span>
              </p>
            </div>
          )}

          {error && (
            <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-slate-100">
              <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">{error}</h3>
              <p className="text-slate-500">입력한 정보를 확인하고 다시 검색해보세요.</p>
            </div>
          )}

          {!error && meals.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {meals.map((meal, index) => (
                <MealCard key={`${meal.MLSV_YMD}-${index}`} meal={meal} />
              ))}
            </div>
          )}

          {!error && meals.length === 0 && !isLoading && !selectedSchool && (
            <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-slate-100">
              <div className="w-20 h-20 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">검색 결과가 없습니다</h3>
              <p className="text-slate-500">교육청과 학교명, 기간을 선택하고 조회를 시작해보세요.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
