import React, { useCallback, useState } from 'react';
import { Upload, FileJson, FileSpreadsheet, AlertCircle } from 'lucide-react';
import { parseData } from '../utils/parser';
import type { TimetableEntry } from '../utils/parser';

interface FileUploadProps {
    onDataLoaded: (data: TimetableEntry[]) => void;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onDataLoaded }) => {
    const [isDragOver, setIsDragOver] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(false);
    }, []);

    const processFile = async (file: File) => {
        setError(null);
        setLoading(true);
        try {
            if (!file.name.match(/\.(json|xlsx|xls)$/)) {
                throw new Error("Please upload a .json or .xlsx file");
            }
            const data = await parseData(file);
            if (data.length === 0) {
                throw new Error("No valid valid timetable entries found. Check your column names (needs Day, Period, Course Code/Name).");
            }
            onDataLoaded(data);
        } catch (err: any) {
            setError(err.message || "Failed to parse file");
        } finally {
            setLoading(false);
        }
    };

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            processFile(e.dataTransfer.files[0]);
        }
    }, []);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            processFile(e.target.files[0]);
        }
    }

    return (
        <div className="w-full max-w-2xl mx-auto mt-10">
            <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`
          relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 cursor-pointer
          ${isDragOver
                        ? 'border-indigo-500 bg-indigo-50 scale-[1.02]'
                        : 'border-slate-200 hover:border-indigo-400 hover:bg-slate-50 bg-white'
                    }
        `}
            >
                <input
                    type="file"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={handleFileChange}
                    accept=".json,.xlsx,.xls"
                />

                <div className="flex flex-col items-center gap-4">
                    <div className={`p-4 rounded-full ${isDragOver ? 'bg-indigo-100' : 'bg-slate-100'} transition-colors`}>
                        {loading ? (
                            <div className="animate-spin w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full" />
                        ) : (
                            <Upload className={`w-8 h-8 ${isDragOver ? 'text-indigo-600' : 'text-slate-400'}`} />
                        )}
                    </div>

                    <div>
                        <h3 className="text-xl font-semibold text-slate-700 mb-1">
                            Upload your timetable
                        </h3>
                        <p className="text-slate-500">
                            Drag & drop a JSON or Excel file here, or click to browse
                        </p>
                    </div>

                    <div className="flex gap-3 text-sm text-slate-400 mt-2">
                        <span className="flex items-center gap-1"><FileJson className="w-4 h-4" /> .json</span>
                        <span className="flex items-center gap-1"><FileSpreadsheet className="w-4 h-4" /> .xlsx</span>
                    </div>
                </div>
            </div>

            {error && (
                <div className="mt-4 p-4 rounded-lg bg-red-50 border border-red-100 flex items-center gap-3 text-red-600 animate-in fade-in slide-in-from-top-2">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <p>{error}</p>
                </div>
            )}
        </div>
    );
};
