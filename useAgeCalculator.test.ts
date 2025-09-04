import { calculateAgePure } from './useAgeCalculator';
import type { Age } from '../types';

describe('calculateAgePure', () => {
    it('should calculate age correctly for a birthday that has passed this year', () => {
        const today = new Date('2024-07-22');
        const birthDate = '1990-03-15';
        const expectedAge: Age = { years: 34, months: 4, days: 7 };
        expect(calculateAgePure(birthDate, today)).toEqual(expectedAge);
    });

    it('should calculate age correctly for a birthday yet to come this year', () => {
        const today = new Date('2024-07-22');
        const birthDate = '1990-11-25';
        const expectedAge: Age = { years: 33, months: 7, days: 27 };
        expect(calculateAgePure(birthDate, today)).toEqual(expectedAge);
    });

    it('should calculate age correctly when the birthday is today', () => {
        const today = new Date('2024-07-22');
        const birthDate = '1990-07-22';
        const expectedAge: Age = { years: 34, months: 0, days: 0 };
        expect(calculateAgePure(birthDate, today)).toEqual(expectedAge);
    });
    
    it('should calculate age correctly when the birthday is tomorrow', () => {
        const today = new Date('2024-07-22'); // Previous month (June) has 30 days
        const birthDate = '1990-07-23';
        const expectedAge: Age = { years: 33, months: 11, days: 29 };
        expect(calculateAgePure(birthDate, today)).toEqual(expectedAge);
    });

    it('should handle a leap year birthday (Feb 29) on a non-leap year date', () => {
        const today = new Date('2023-03-01');
        const birthDate = '2020-02-29';
        // The logic considers the 3 years to be complete on Mar 1 of the non-leap year.
        const expectedAge: Age = { years: 3, months: 0, days: 0 };
        expect(calculateAgePure(birthDate, today)).toEqual(expectedAge);
    });

    it('should show not-yet-3-years for a leap birthday the day before the anniversary on a non-leap year', () => {
        const today = new Date('2023-02-28');
        const birthDate = '2020-02-29';
        const expectedAge: Age = { years: 2, months: 11, days: 30 };
        expect(calculateAgePure(birthDate, today)).toEqual(expectedAge);
    });

    it('should handle a leap year birthday on the exact leap day', () => {
        const today = new Date('2024-02-29');
        const birthDate = '2020-02-29';
        const expectedAge: Age = { years: 4, months: 0, days: 0 };
        expect(calculateAgePure(birthDate, today)).toEqual(expectedAge);
    });

    it('should handle month-end calculations correctly (e.g., Mar 31 to Apr 30)', () => {
        const today = new Date('2024-04-30');
        const birthDate = '2024-03-31';
        const expectedAge: Age = { years: 0, months: 0, days: 30 };
        expect(calculateAgePure(birthDate, today)).toEqual(expectedAge);
    });

    it('should return 0 for all fields for a baby born today', () => {
        const today = new Date('2024-07-22');
        const birthDate = '2024-07-22';
        const expectedAge: Age = { years: 0, months: 0, days: 0 };
        expect(calculateAgePure(birthDate, today)).toEqual(expectedAge);
    });

    it('should calculate age correctly for a one-day-old baby', () => {
        const today = new Date('2024-07-22');
        const birthDate = '2024-07-21';
        const expectedAge: Age = { years: 0, months: 0, days: 1 };
        expect(calculateAgePure(birthDate, today)).toEqual(expectedAge);
    });

    it('should handle crossing a year boundary correctly (e.g., Dec 25 to Jan 5)', () => {
        const today = new Date('2025-01-05');
        const birthDate = '2024-12-25';
        const expectedAge: Age = { years: 0, months: 0, days: 11 };
        expect(calculateAgePure(birthDate, today)).toEqual(expectedAge);
    });
});
