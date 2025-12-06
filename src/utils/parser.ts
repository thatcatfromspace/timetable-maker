import * as XLSX from 'xlsx';
import { DAYS } from './constants';
import type { PeriodNumber } from './constants';

export interface RawEntry {
    Period: number | string;
    'Course Code': string;
    'Course Name': string;
    'Room/Lab': string;
    Day?: string; // Optional, strict JSON might not have it if it's per day, but let's assume flat list including Day or we need a way to determine Day.
    // Actually, standard timetables usually have Day as a column or are structured by Day. 
    // Let's assume the user's JSON/Excel has a "Day" column or similar.
    // If not, we might need to ask, but for now let's support "Day".
    [key: string]: any;
}

export interface TimetableEntry {
    id: string;
    day: string;
    period: PeriodNumber;
    courseCode: string;
    courseName: string;
    room: string;
    type: 'Theory' | 'Lab';
}

const cleanString = (str: any) => String(str || '').trim();

const detectType = (courseName: string, room: string): 'Theory' | 'Lab' => {
    const lowerName = cleanString(courseName).toLowerCase();
    const lowerRoom = cleanString(room).toLowerCase();

    if (lowerName.includes('lab') || lowerName.includes('practical') || lowerRoom.includes('lab')) {
        return 'Lab';
    }
    return 'Theory';
};

const normalizeDay = (day: string): string | null => {
    const lower = day.toLowerCase();
    const found = DAYS.find(d => d.toLowerCase() === lower || d.toLowerCase().startsWith(lower.slice(0, 3)));
    return found || null;
}

export const parseData = async (file: File): Promise<TimetableEntry[]> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = (e) => {
            try {
                const data = e.target?.result;
                let pdata: RawEntry[] = [];

                if (file.name.endsWith('.json')) {
                    const jsonText = data as string;
                    pdata = JSON.parse(jsonText);
                } else {
                    const workbook = XLSX.read(data, { type: 'binary' });
                    const firstSheetName = workbook.SheetNames[0];
                    const worksheet = workbook.Sheets[firstSheetName];
                    pdata = XLSX.utils.sheet_to_json(worksheet);
                }

                // Transform to internal format
                const entries: TimetableEntry[] = [];

                pdata.forEach((row, index) => {
                    // Flexible key matching
                    const keys = Object.keys(row);
                    const getVal = (keyPart: string) => {
                        const k = keys.find(key => key.toLowerCase().includes(keyPart.toLowerCase()));
                        return k ? row[k] : undefined;
                    }

                    const rawPeriod = getVal('Period');

                    // Handle Period
                    let periodNum: PeriodNumber | null = null;
                    if (rawPeriod) {
                        const p = parseInt(String(rawPeriod));
                        if (p >= 1 && p <= 9) periodNum = p as PeriodNumber;
                    }

                    const dayRaw = getVal('Day');
                    const day = normalizeDay(String(dayRaw || ''));

                    // If valid row
                    if (periodNum && day) {
                        const courseCode = cleanString(getVal('Code') || getVal('Course Code'));
                        const courseName = cleanString(getVal('Name') || getVal('Course Name'));
                        const room = cleanString(getVal('Room') || getVal('Lab'));

                        entries.push({
                            id: `entry-${index}-${Date.now()}`,
                            day,
                            period: periodNum,
                            courseCode,
                            courseName,
                            room,
                            type: detectType(courseName, room)
                        });
                    }
                });

                resolve(entries);

            } catch (err) {
                reject(err);
            }
        };

        reader.onerror = (err) => reject(err);

        if (file.name.endsWith('.json')) {
            reader.readAsText(file);
        } else {
            reader.readAsBinaryString(file);
        }
    });
};
