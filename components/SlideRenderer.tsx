import React from 'react';
import { SlideData } from '../types';
import TitleSlide from './slides/TitleSlide';
import SectionSlide from './slides/SectionSlide';
import ContentSlide from './slides/ContentSlide';
import CodeSlide from './slides/CodeSlide';
import DiagramSlide from './slides/DiagramSlide';
import ClosingSlide from './slides/ClosingSlide';

const SlideRenderer: React.FC<{ slide: SlideData }> = ({ slide }) => {
    switch (slide.type) {
        case 'title':
            return <TitleSlide slide={slide} />;
        case 'section':
            return <SectionSlide slide={slide} />;
        case 'content':
            return <ContentSlide slide={slide} />;
        case 'code':
            return <CodeSlide slide={slide} />;
        case 'diagram':
            return <DiagramSlide slide={slide} />;
        case 'closing':
            return <ClosingSlide slide={slide} />;
        default:
            return null;
    }
};

export default SlideRenderer;
