
import { NEIS_API_KEY } from '../constants';
import { SchoolInfo, MealInfo } from '../types';

const BASE_URL = 'https://open.neis.go.kr/hub';

export async function fetchSchoolInfo(officeCode: string, schoolName: string): Promise<SchoolInfo[]> {
  const url = `${BASE_URL}/schoolInfo?KEY=${NEIS_API_KEY}&Type=json&ATPT_OFCDC_SC_CODE=${officeCode}&SCHUL_NM=${encodeURIComponent(schoolName)}`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.schoolInfo) {
      return data.schoolInfo[1].row as SchoolInfo[];
    }
    return [];
  } catch (error) {
    console.error('Error fetching school info:', error);
    throw error;
  }
}

export async function fetchMealInfo(
  officeCode: string, 
  schoolCode: string, 
  startDate: string, 
  endDate: string
): Promise<MealInfo[]> {
  const formattedStart = startDate.replace(/-/g, '');
  const formattedEnd = endDate.replace(/-/g, '');
  
  const url = `${BASE_URL}/mealServiceDietInfo?KEY=${NEIS_API_KEY}&Type=json&ATPT_OFCDC_SC_CODE=${officeCode}&SD_SCHUL_CODE=${schoolCode}&MLSV_FROM_YMD=${formattedStart}&MLSV_TO_YMD=${formattedEnd}`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.mealServiceDietInfo) {
      return data.mealServiceDietInfo[1].row as MealInfo[];
    }
    return [];
  } catch (error) {
    console.error('Error fetching meal info:', error);
    throw error;
  }
}

export function cleanMenuString(menu: string): string[] {
  // NEIS menu string often contains allergy codes like (1.2.3.4) and <br/>
  return menu
    .split('<br/>')
    .map(item => item.replace(/\([0-9.]+\)/g, '').trim())
    .filter(item => item !== '');
}

export function formatDateString(dateStr: string): string {
  if (dateStr.length !== 8) return dateStr;
  const year = dateStr.substring(0, 4);
  const month = dateStr.substring(4, 6);
  const day = dateStr.substring(6, 8);
  return `${year}년 ${month}월 ${day}일`;
}
