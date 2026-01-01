import React from 'react';
import { SlideData } from '../../types';

const SectionSlide: React.FC<{ slide: SlideData }> = ({ slide }) => {
    return (
        <div className="flex flex-col h-full justify-center items-center text-center">
            <span className="px-4 py-1 bg-[#4285F4] text-white rounded-full text-sm font-bold tracking-wider mb-6">
                {slide.section}
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-[#202124] mb-4">
                {slide.title}
            </h1>
            <div className="w-24 h-2 bg-[#FBBC04] rounded-full mt-4" />
        </div>
    );
};

export default SectionSlide;
