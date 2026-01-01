import React from 'react';
import { SlideData } from '../../types';
import { Github, Mail, MessageSquare } from 'lucide-react';

const ClosingSlide: React.FC<{ slide: SlideData }> = ({ slide }) => {
    return (
        <div className="flex flex-col h-full justify-center items-center text-center">
            <div className="w-24 h-24 bg-[#34A853] rounded-full mb-8 flex items-center justify-center animate-bounce">
                <MessageSquare size={48} className="text-white" />
            </div>
            <h1 className="text-6xl font-bold text-[#202124] mb-4">
                {slide.title}
            </h1>
            <h2 className="text-2xl text-[#5F6368] mb-16">
                {slide.subtitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-gray-500">
                {slide.content?.toString().split('\n').map((line, i) => (
                    <div key={i} className="flex items-center gap-3 bg-gray-50 px-6 py-3 rounded-2xl border border-gray-100">
                        {i === 0 && <Github size={20} className="text-[#4285F4]" />}
                        {i === 1 && <Mail size={20} className="text-black" />}
                        <span className="font-medium text-lg">{line}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ClosingSlide;
