import React from 'react';
import type { PeriodNumber } from '../utils/constants';
import { PERIODS, DAYS } from '../utils/constants';
import type { TimetableEntry } from '../utils/parser';
import { getSubjectColor } from '../utils/colors';

interface TimetableGridProps {
    data: TimetableEntry[];
    captureRef?: React.RefObject<HTMLDivElement | null>;
}

export const TimetableGrid: React.FC<TimetableGridProps> = ({ data, captureRef }) => {
    const periods = [1, 2, 3, 4, 5, 6, 7, 8, 9] as PeriodNumber[];

    // Helper to get entry for a specific day and period
    const getEntry = (day: string, period: number) => {
        return data.find(
            d => d.day.toLowerCase() === day.toLowerCase() && d.period === period
        );
    };

    return (
        <div className="overflow-x-auto pb-4" ref={captureRef}>
            <div className="min-w-[1000px] p-8 bg-white rounded-xl shadow-sm border border-slate-200" id="timetable-content">
                {/* Header Row */}
                <div className="grid grid-cols-[100px_repeat(9,1fr)] gap-2 mb-2">
                    <div className="flex items-center justify-center font-bold text-slate-400 uppercase tracking-wider text-xs">
                        Day / Time
                    </div>
                    {periods.map((p) => (
                        <div key={p} className="flex flex-col items-center justify-center p-2 bg-slate-50 rounded-lg border border-slate-100">
                            <span className="font-bold text-slate-700 text-lg">{p}</span>
                            <span className="text-[10px] text-slate-400 font-medium whitespace-nowrap">{PERIODS[p]}</span>
                        </div>
                    ))}
                </div>

                {/* Days Rows */}
                <div className="space-y-2">
                    {DAYS.map((day) => (
                        <div key={day} className="grid grid-cols-[100px_repeat(9,1fr)] gap-2 group">
                            {/* Day Label */}
                            <div className="flex items-center justify-center bg-slate-900 text-white rounded-lg font-semibold text-sm shadow-sm">
                                {day.substring(0, 3)}
                            </div>

                            {/* Periods */}
                            {periods.map((p) => {
                                const entry = getEntry(day, p);

                                if (!entry) {
                                    return (
                                        <div
                                            key={`${day}-${p}`}
                                            className="bg-slate-50/50 rounded-lg border border-slate-100 border-dashed"
                                        />
                                    );
                                }

                                const colors = getSubjectColor(entry.courseCode, entry.courseName, entry.type === 'Lab');

                                return (
                                    <div
                                        key={entry.id}
                                        className="relative flex flex-col justify-between p-2 rounded-lg border transition-all hover:scale-[1.02] hover:shadow-md cursor-default h-[85px]"
                                        style={{
                                            backgroundColor: colors.bg,
                                            borderColor: colors.border,
                                        }}
                                    >
                                        <div className="flex justify-between items-start gap-1">
                                            <span
                                                className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-white/40 backdrop-blur-sm truncate max-w-full"
                                                style={{ color: colors.text }}
                                                title={entry.courseCode}
                                            >
                                                {entry.courseCode}
                                            </span>
                                            {entry.type === 'Lab' && (
                                                <span className="text-[8px] font-black uppercase tracking-tighter opacity-60 ml-auto" style={{ color: colors.text }}>
                                                    LAB
                                                </span>
                                            )}
                                        </div>

                                        <div
                                            className="font-semibold text-xs leading-tight line-clamp-2"
                                            style={{ color: colors.text }}
                                            title={entry.courseName}
                                        >
                                            {entry.courseName}
                                        </div>

                                        <div className="flex items-center gap-1 mt-auto">
                                            {/* Room */}
                                            <div
                                                className="text-[10px] font-medium opacity-80 truncate bg-black/5 px-1 rounded"
                                                style={{ color: colors.text }}
                                            >
                                                {entry.room}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
