import React from 'react';
import { SlideData } from '../../types';
import { CheckCircle } from 'lucide-react';
import { AGENDA_ITEMS, FLUTTER_FEATURES } from '../../constants';

const ContentSlide: React.FC<{ slide: SlideData }> = ({ slide }) => {
    // Agenda Slide
    if (slide.id === 1) {
        return (
            <div className="flex flex-col h-full">
                <h2 className="text-4xl font-bold text-[#202124] mb-12 border-l-8 border-[#4285F4] pl-6">
                    {slide.title}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1">
                    {AGENDA_ITEMS.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-6 p-6 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-gray-100 group">
                            <div className="p-4 bg-white rounded-xl shadow-sm group-hover:scale-110 transition-transform">
                                {item.icon}
                            </div>
                            <span className="text-xl font-semibold text-gray-700">{item.text}</span>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    // Why Choose Flutter Features Slide
    if (slide.id === 4) {
        return (
            <div className="flex flex-col h-full">
                <h2 className="text-4xl font-bold text-[#202124] mb-12 border-l-8 border-[#EA4335] pl-6">
                    {slide.title}
                </h2>
                <div className="grid grid-cols-2 gap-8 flex-1">
                    {FLUTTER_FEATURES.map((feat, idx) => (
                        <div key={idx} className="p-8 rounded-3xl border-2 border-dashed border-gray-200 flex flex-col items-start gap-4">
                            <div className="p-3 rounded-lg" style={{ backgroundColor: feat.color + '20' }}>
                                {React.cloneElement(feat.icon as React.ReactElement, { size: 32, color: feat.color })}
                            </div>
                            <h3 className="text-2xl font-bold" style={{ color: feat.color }}>{feat.title}</h3>
                            <p className="text-gray-600 text-lg">{feat.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full">
            <h2 className="text-4xl font-bold text-[#202124] mb-12 border-l-8 border-[#34A853] pl-6">
                {slide.title}
            </h2>
            <div className="flex flex-col md:flex-row gap-12 items-start h-full">
                <div className="flex-1 space-y-6">
                    {Array.isArray(slide.content) ? (
                        <ul className="space-y-6">
                            {slide.content.map((item, i) => (
                                <li key={i} className="flex items-start gap-4 text-2xl text-gray-700 leading-relaxed">
                                    <CheckCircle className="mt-2 w-6 h-6 text-[#4285F4] flex-shrink-0" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-2xl text-gray-600 leading-relaxed">
                            {slide.content}
                        </p>
                    )}
                </div>
                {slide.image && (
                    <div className="w-full md:w-1/3 flex justify-center items-center bg-gray-50 rounded-3xl p-8 border border-gray-100">
                        <img src={slide.image} alt="Slide illustration" className="max-h-[300px] object-contain" />
                    </div>
                )}
            </div>
        </div>
    );
};

export default ContentSlide;
