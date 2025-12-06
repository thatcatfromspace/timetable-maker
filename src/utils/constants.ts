export const PeriodTime = {
    One: "08:30-09:20",
    Two: "09:20-10:10",
    Three: "10:30-11:20",
    Four: "11:20-12:10",
    Five: "13:40-14:30",
    Six: "14:30-15:20",
    Seven: "15:30-16:20",
    Eight: "16:20-17:10",
    Nine: "17:10-18:20",
} as const;

export type PeriodTimeType = typeof PeriodTime[keyof typeof PeriodTime];

export type PeriodNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export const PERIODS: Record<PeriodNumber, string> = {
    1: PeriodTime.One,
    2: PeriodTime.Two,
    3: PeriodTime.Three,
    4: PeriodTime.Four,
    5: PeriodTime.Five,
    6: PeriodTime.Six,
    7: PeriodTime.Seven,
    8: PeriodTime.Eight,
    9: PeriodTime.Nine,
};

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
