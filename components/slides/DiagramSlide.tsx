import React from 'react';
import { SlideData } from '../../types';
import { Layout, BookOpen, Globe, Layers, Container, TextSelection, Columns } from 'lucide-react';

const DiagramSlide: React.FC<{ slide: SlideData }> = ({ slide }) => {
    // Widget Tree logic
    if (slide.id === 6) {
        return (
            <div className="flex flex-col h-full">
                <h2 className="text-4xl font-bold text-[#202124] mb-8 border-l-8 border-[#4285F4] pl-6">
                    {slide.title}
                </h2>
                <p className="text-xl text-gray-600 mb-8">{slide.content}</p>
                <div className="flex-1 flex justify-center items-center">
                    <div className="relative flex flex-col items-center gap-8">
                        <div className="px-10 py-4 bg-[#4285F4] text-white rounded-xl font-bold text-xl shadow-lg z-10 flex items-center gap-2"><Container size={24} /> Scaffold</div>
                        <div className="flex gap-16">
                            <div className="flex flex-col items-center gap-8 relative">
                                <div className="absolute top-[-32px] left-1/2 w-px h-8 bg-gray-300 -translate-x-1/2" />
                                <div className="px-8 py-3 bg-[#EA4335] text-white rounded-xl font-bold shadow-md flex items-center gap-2"><Layout size={20} /> AppBar</div>
                                <div className="px-8 py-3 bg-gray-100 text-gray-700 rounded-xl font-bold shadow-sm flex items-center gap-2"><TextSelection size={20} /> Text</div>
                            </div>
                            <div className="flex flex-col items-center gap-8 relative">
                                <div className="absolute top-[-32px] left-1/2 w-px h-8 bg-gray-300 -translate-x-1/2" />
                                <div className="px-8 py-3 bg-[#34A853] text-white rounded-xl font-bold shadow-md flex items-center gap-2"><Layers size={20} /> Body</div>
                                <div className="px-8 py-3 bg-[#34A853] text-white rounded-xl font-bold shadow-md flex items-center gap-2"><Columns size={20} /> Column</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Clean Arch Diagram
    if (slide.id === 26) {
        return (
            <div className="flex flex-col h-full">
                <h2 className="text-4xl font-bold text-[#202124] mb-8 border-l-8 border-[#34A853] pl-6">
                    {slide.title}
                </h2>
                <div className="flex-1 grid grid-cols-3 gap-8 p-4">
                    <div className="h-full bg-[#4285F4] text-white p-8 rounded-3xl flex flex-col items-center justify-center text-center shadow-lg transform hover:scale-105 transition-transform cursor-pointer">
                        <Layout size={48} className="mb-4" />
                        <h3 className="text-2xl font-bold mb-4">Presentation</h3>
                        <p className="text-sm opacity-90">UI, Widgets, Provider</p>
                    </div>
                    <div className="h-full bg-[#EA4335] text-white p-8 rounded-3xl flex flex-col items-center justify-center text-center shadow-lg transform hover:scale-105 transition-transform cursor-pointer">
                        <BookOpen size={48} className="mb-4" />
                        <h3 className="text-2xl font-bold mb-4">Domain</h3>
                        <p className="text-sm opacity-90">Logic, Use Cases, Entities</p>
                    </div>
                    <div className="h-full bg-[#FBBC04] text-white p-8 rounded-3xl flex flex-col items-center justify-center text-center shadow-lg transform hover:scale-105 transition-transform cursor-pointer">
                        <Globe size={48} className="mb-4" />
                        <h3 className="text-2xl font-bold mb-4">Data</h3>
                        <p className="text-sm opacity-90">API, DB, Repositories</p>
                    </div>
                </div>
            </div>
        );
    }

    return null;
};

export default DiagramSlide;
