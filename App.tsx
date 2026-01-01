import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { slides } from './slidesData';
import SlideRenderer from './components/SlideRenderer';

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const nextSlide = useCallback(() => {
    if (currentSlide < slides.length - 1) {
      setDirection(1);
      setCurrentSlide(prev => prev + 1);
    }
  }, [currentSlide]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide(prev => prev - 1);
    }
  }, [currentSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  return (
    <div className="relative w-screen h-screen bg-gray-50 flex items-center justify-center overflow-hidden font-['Poppins']">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />

      {/* GDG Top Bar Decorations */}
      <div className="absolute top-0 left-0 w-full h-2 flex">
        <div className="h-full flex-1 bg-[#4285F4]" />
        <div className="h-full flex-1 bg-[#EA4335]" />
        <div className="h-full flex-1 bg-[#FBBC04]" />
        <div className="h-full flex-1 bg-[#34A853]" />
      </div>

      {/* Main Slide Area */}
      <div className="relative w-[90%] h-[85%] bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 }
            }}
            className="w-full h-full flex flex-col p-12 md:p-16 lg:p-20 relative"
          >
            <SlideRenderer slide={slides[currentSlide]} />

            {/* Page Number */}
            <div className="absolute bottom-8 right-12 text-gray-400 font-medium text-sm">
              {currentSlide + 1} / {slides.length}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-4 z-50">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="p-3 rounded-full bg-white shadow-lg hover:bg-gray-100 disabled:opacity-30 transition-all border border-gray-100"
        >
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <div className="relative flex justify-center">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="px-6 py-2 bg-white rounded-full shadow-md border border-gray-100 text-xs font-bold tracking-widest text-gray-400 uppercase hover:bg-gray-50 transition-colors whitespace-nowrap"
          >
            Flutter Workshop
          </button>

          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95, x: "-50%" }}
                animate={{ opacity: 1, y: 0, scale: 1, x: "-50%" }}
                exit={{ opacity: 0, y: 10, scale: 0.95, x: "-50%" }}
                style={{ left: "50%" }}
                className="absolute bottom-full mb-4 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 z-[100] overflow-hidden"
              >
                <div className="max-h-80 overflow-y-auto p-2 overscroll-contain">
                  <div className="flex flex-col gap-1">
                    {slides.map((slide, index) => (
                      <button
                        key={slide.id}
                        onClick={() => {
                          setCurrentSlide(index);
                          setIsMenuOpen(false);
                        }}
                        className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-colors flex items-center gap-3 ${currentSlide === index
                          ? 'bg-blue-50 text-blue-600 font-medium'
                          : 'hover:bg-gray-50 text-gray-600'
                          }`}
                      >
                        <span className="text-xs opacity-50 font-mono w-6">
                          {(index + 1).toString().padStart(2, '0')}
                        </span>
                        <span className="truncate flex-1">
                          {slide.title || `Slide ${index + 1}`}
                        </span>
                        {currentSlide === index && (
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <button
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className="p-3 rounded-full bg-white shadow-lg hover:bg-gray-100 disabled:opacity-30 transition-all border border-gray-100"
        >
          <ChevronRight className="w-6 h-6 text-gray-700" />
        </button>
      </div>
    </div>
  );
};

export default App;