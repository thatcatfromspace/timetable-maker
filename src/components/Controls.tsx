import React from 'react';
import { FileImage, FileText, FileSpreadsheet, RotateCcw } from 'lucide-react';
import html2canvas from 'html2canvas-pro';
import jsPDF from 'jspdf';
import * as XLSX from 'xlsx';
import type { TimetableEntry } from '../utils/parser';

interface ControlsProps {
    onReset: () => void;
    entries: TimetableEntry[];
    targetId: string; // The ID of the DOM element to capture
}

export const Controls: React.FC<ControlsProps> = ({ onReset, entries, targetId }) => {

    const handleExportImage = async () => {
        const element = document.getElementById(targetId);
        if (!element) return;

        // Scale up for better resolution
        const canvas = await html2canvas(element, { scale: 2, useCORS: true });
        const link = document.createElement('a');
        link.download = 'timetable.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    };

    const handleExportPDF = async () => {
        const element = document.getElementById(targetId);
        if (!element) return;

        const canvas = await html2canvas(element, { scale: 2 });
        const imgData = canvas.toDataURL('image/png');

        // Landscape A4
        const pdf = new jsPDF('l', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();

        const imgWidth = pdfWidth - 20; // 10mm margin
        const imgHeight = (canvas.height * imgWidth) / canvas.width;

        let y = 10;
        if (imgHeight < pdfHeight) {
            y = (pdfHeight - imgHeight) / 2;
        }

        pdf.addImage(imgData, 'PNG', 10, y, imgWidth, imgHeight);
        pdf.save('timetable.pdf');
    };

    const handleExportExcel = () => {
        const rows = entries.map(e => ({
            Day: e.day,
            Period: e.period,
            'Course Code': e.courseCode,
            'Course Name': e.courseName,
            'Room': e.room,
            'Type': e.type
        }));

        const ws = XLSX.utils.json_to_sheet(rows);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Timetable");
        XLSX.writeFile(wb, "timetable.xlsx");
    };

    return (
        <div className="flex flex-wrap items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-6">
            <button
                onClick={onReset}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            >
                <RotateCcw className="w-4 h-4" />
                New Upload
            </button>

            <div className="h-8 w-px bg-slate-200 mx-2" />

            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mr-2">Export As</span>

            <button
                onClick={handleExportImage}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors shadow-sm hover:shadow"
            >
                <FileImage className="w-4 h-4" />
                PNG Image
            </button>

            <button
                onClick={handleExportPDF}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-rose-600 hover:bg-rose-700 rounded-lg transition-colors shadow-sm hover:shadow"
            >
                <FileText className="w-4 h-4" />
                PDF Document
            </button>

            <button
                onClick={handleExportExcel}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors shadow-sm hover:shadow"
            >
                <FileSpreadsheet className="w-4 h-4" />
                Excel Sheet
            </button>
        </div>
    );
};
