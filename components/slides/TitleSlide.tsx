import React from 'react';
import { SlideData } from '../../types';

const TitleSlide: React.FC<{ slide: SlideData }> = ({ slide }) => {
    return (
        <div className="flex flex-col h-full justify-center">
            <div className="flex gap-4 mb-6">
                <div className="w-12 h-12 bg-[#4285F4] rounded-lg" />
                <div className="w-12 h-12 bg-[#EA4335] rounded-lg rotate-12" />
                <div className="w-12 h-12 bg-[#FBBC04] rounded-lg -rotate-12" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-[#202124] leading-tight mb-4">
                {slide.title}
            </h1>
            <h2 className="text-2xl md:text-3xl font-medium text-[#5F6368] mb-12">
                {slide.subtitle}
            </h2>
            <div className="space-y-2 mt-auto">
                {slide.content?.toString().split('\n').map((line, i) => (
                    <p key={i} className={i === 0 ? "text-lg text-gray-600 font-medium" : "text-base text-gray-400 max-w-2xl"}>{line}</p>
                ))}
            </div>
            <div className="absolute right-20 top-1/2 -translate-y-1/2 opacity-10">
                <svg width="400" height="400" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M200 0L373.205 100V300L200 400L26.7949 300V100L200 0Z" fill="#4285F4" />
                </svg>
            </div>
        </div>
    );
};

export default TitleSlide;
