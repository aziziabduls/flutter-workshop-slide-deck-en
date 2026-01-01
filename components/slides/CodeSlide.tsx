import React from 'react';
import { SlideData } from '../../types';

const CodeSlide: React.FC<{ slide: SlideData }> = ({ slide }) => {
    return (
        <div className="flex flex-col h-full">
            <h2 className="text-4xl font-bold text-[#202124] mb-8 border-l-8 border-[#FBBC04] pl-6">
                {slide.title}
            </h2>
            <div className="flex-1 bg-[#1E1E1E] rounded-3xl p-8 shadow-inner overflow-auto border-4 border-gray-200">
                <div className="flex gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                    <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                    <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                </div>
                <pre className="code-font text-blue-300 text-lg leading-relaxed">
                    {slide.code}
                </pre>
            </div>
        </div>
    );
};

export default CodeSlide;
