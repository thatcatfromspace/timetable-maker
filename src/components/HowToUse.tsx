import React, { useState } from 'react';
import { Copy, Check, Info } from 'lucide-react';
import { PeriodTime } from '../utils/constants';

const AI_PROMPT = `I need you to convert my timetable text/image data into a JSON structure for a timetable app.
Output ONLY a valid JSON array.

SCHEMA:
[
  {
    "Day": "Monday",
    "Period": 1, 
    "Course Code": "CS101",
    "Course Name": "Subject Name",
    "Room": "Room No"
  }
]

RULES:
- "Day" must be a full day name (e.g., "Monday", "Tuesday").
- "Period" must be a number from 1 to 9. Map time slots as follows:
  1: ${PeriodTime.One}
  2: ${PeriodTime.Two}
  3: ${PeriodTime.Three}
  4: ${PeriodTime.Four}
  5: ${PeriodTime.Five}
  6: ${PeriodTime.Six}
  7: ${PeriodTime.Seven}
  8: ${PeriodTime.Eight}
  9: ${PeriodTime.Nine}
- If a class name implies a Lab (e.g., "Software Lab"), ensure "Lab" is in the name.
`;

export const HowToUse: React.FC = () => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(AI_PROMPT);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="max-w-3xl mx-auto mt-16 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm flex flex-col">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                        <Info className="w-5 h-5" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-800">How to use this tool</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Step 1 */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Step 1: Get Data</h3>
                        <p className="text-slate-600 leading-relaxed">
                            You need your <strong>Class</strong> and <strong>Lab</strong> timetables. Use an AI tool (like ChatGPT or Gemini) to convert your raw timetable key/image into the correct format.
                        </p>
                    </div>

                    {/* Step 2 */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Step 2: Use AI</h3>
                        <p className="text-slate-600 leading-relaxed">
                            Copy this prompt and paste it into your favorite AI assistant along with your timetable data/image.
                        </p>

                        <div className="relative group">
                            <div className="absolute top-3 right-3 z-10">
                                <button
                                    onClick={handleCopy}
                                    className={`
                    flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-sm transition-all
                    ${copied
                                            ? 'bg-emerald-100 text-emerald-700 border border-emerald-200 cursor-default'
                                            : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-300 hover:text-indigo-600'
                                        }
                  `}
                                >
                                    {copied ? (
                                        <>
                                            <Check className="w-3.5 h-3.5" />
                                            Copied
                                        </>
                                    ) : (
                                        <>
                                            <Copy className="w-3.5 h-3.5" />
                                            Copy Prompt
                                        </>
                                    )}
                                </button>
                            </div>

                            <pre className="text-[10px] leading-relaxed bg-slate-900 text-slate-300 p-4 rounded-xl overflow-x-auto border border-slate-800 font-mono h-[140px]">
                                {AI_PROMPT}
                            </pre>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
