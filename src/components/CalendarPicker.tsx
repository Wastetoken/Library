import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ComponentWrapper from './ComponentWrapper';
import { INNER_WELL_STYLE, VOLUMETRIC_ACTIVE_STYLE } from '../constants/styles';

const CalendarPicker = () => {
    const [selectedDate, setSelectedDate] = useState(new Date().toDateString());
    // Simplified calendar UI for display purposes
    const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    const dummyDates = [28, 29, 30, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
    const today = new Date().getDate();

    const handleDateClick = (day: number) => {
        if (day > 0 && day <= 31) {
            const newDate = new Date();
            newDate.setDate(day);
            setSelectedDate(newDate.toDateString());
        }
    };

    return (
        <ComponentWrapper title="9. Calendar Picker" description="A highly styled date selection component suitable for form inputs and scheduling views.">
            <div className={`p-4 rounded-xl ${INNER_WELL_STYLE}`}>
                <div className="flex justify-between items-center mb-4">
                    <button className="text-neutral-400 hover:text-white"><ChevronLeft className="w-5 h-5" /></button>
                    <span className="text-white font-semibold">November 2025</span>
                    <button className="text-neutral-400 hover:text-white"><ChevronRight className="w-5 h-5" /></button>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-xs">
                    {days.map(day => (
                        <div key={day} className="text-neutral-500 font-bold">{day}</div>
                    ))}
                    {dummyDates.map((day, index) => {
                        const isThisMonth = day > 0 && day < 28;
                        const isSelected = isThisMonth && day === 15; // Example selection
                        const isToday = isThisMonth && day === today;

                        return (
                            <button
                                key={index}
                                onClick={() => isThisMonth && handleDateClick(day)}
                                className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-medium transition-all duration-150
                                    ${!isThisMonth ? 'text-neutral-600 cursor-not-allowed' : 'text-white hover:bg-white/10'}
                                    ${isSelected ? VOLUMETRIC_ACTIVE_STYLE + ' border-orange-500 text-white' : ''}
                                    ${isToday && !isSelected ? 'border-2 border-orange-400/50' : ''}`}
                                disabled={!isThisMonth}
                            >
                                {day > 0 ? day : ''}
                            </button>
                        );
                    })}
                </div>
                <div className="mt-4 pt-4 border-t border-white/5 text-center text-xs text-neutral-400">
                    Selected: <span className="text-orange-300">{selectedDate}</span>
                </div>
            </div>
        </ComponentWrapper>
    );
};

export default CalendarPicker;
