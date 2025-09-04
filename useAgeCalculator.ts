import { useCallback } from 'react';
import type { Age } from '../types';

/**
 * Pure function to calculate age. Exported for unit testing.
 * @param birthDateStr - The birth date in 'YYYY-MM-DD' format.
 * @param today - The current date object for calculation.
 * @returns An Age object with years, months, and days.
 */
export const calculateAgePure = (birthDateStr: string, today: Date): Age => {
    const birthDate = new Date(birthDateStr);

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    // Adjust for negative days
    if (days < 0) {
        months--;
        // Get the last day of the previous month
        const lastDayOfPrevMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
        days += lastDayOfPrevMonth;
    }

    // Adjust for negative months
    if (months < 0) {
        years--;
        months += 12;
    }

    return { years, months, days };
};


export const useAgeCalculator = () => {
    const calculateAge = useCallback((birthDateStr: string): Age => {
        return calculateAgePure(birthDateStr, new Date());
    }, []);

    return calculateAge;
};
