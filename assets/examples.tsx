/**
 * PANDUAN LENGKAP PENGGUNAAN ASSET
 * =================================
 * 
 * File ini menjelaskan berbagai cara menggunakan asset dalam proyek React + Vite
 */

import React from 'react';

// ==========================================
// 1. IMPORT ASSET LOKAL (RECOMMENDED)
// ==========================================

// Import gambar dari folder assets
import flutterLogo from './assets/images/flutter_logo.png';
import mobileDev from './assets/images/mobile_dev.png';

// Cara menggunakan:
export const Example1 = () => (
    <div>
        <img src={flutterLogo} alt="Flutter Logo" className="w-32 h-32" />
        <img src={mobileDev} alt="Mobile Dev" className="w-64 h-64" />
    </div>
);

// ==========================================
// 2. DYNAMIC IMPORT (untuk lazy loading)
// ==========================================

export const Example2 = () => {
    const [imageSrc, setImageSrc] = React.useState('');

    React.useEffect(() => {
        // Load image dynamically
        import('./assets/images/flutter_logo.png')
            .then(module => setImageSrc(module.default));
    }, []);

    return <img src={imageSrc} alt="Lazy loaded" />;
};

// ==========================================
// 3. MENGGUNAKAN URL EKSTERNAL
// ==========================================

export const Example3 = () => (
    <img
        src="https://storage.googleapis.com/cms-storage-bucket/0dbfcc7a595a919641b.png"
        alt="External image"
    />
);

// ==========================================
// 4. BACKGROUND IMAGE dengan CSS
// ==========================================

export const Example4 = () => (
    <div
        className="w-full h-64 bg-cover bg-center"
        style={{ backgroundImage: `url(${flutterLogo})` }}
    >
        Content here
    </div>
);

// ==========================================
// 5. RESPONSIVE IMAGES dengan srcSet
// ==========================================

export const Example5 = () => (
    <img
        src={flutterLogo}
        srcSet={`${flutterLogo} 1x, ${mobileDev} 2x`}
        alt="Responsive image"
    />
);

// ==========================================
// 6. MENGGUNAKAN DALAM DATA/CONFIG
// ==========================================

interface SlideData {
    id: number;
    title: string;
    image?: string;
}

export const slidesWithAssets: SlideData[] = [
    {
        id: 1,
        title: 'Flutter Introduction',
        image: flutterLogo  // ✅ Gunakan imported asset
    },
    {
        id: 2,
        title: 'Mobile Development',
        image: mobileDev
    }
];

// ==========================================
// 7. CONDITIONAL RENDERING dengan Asset
// ==========================================

export const Example7 = ({ showLogo }: { showLogo: boolean }) => (
    <div>
        {showLogo && <img src={flutterLogo} alt="Logo" />}
    </div>
);

// ==========================================
// 8. ASSET dalam FRAMER MOTION
// ==========================================

import { motion } from 'framer-motion';

export const Example8 = () => (
    <motion.img
        src={flutterLogo}
        alt="Animated logo"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
    />
);

// ==========================================
// 9. MULTIPLE IMAGES dalam GALLERY
// ==========================================

const images = [flutterLogo, mobileDev];

export const Example9 = () => (
    <div className="grid grid-cols-2 gap-4">
        {images.map((img, idx) => (
            <img key={idx} src={img} alt={`Image ${idx}`} className="rounded-lg" />
        ))}
    </div>
);

// ==========================================
// 10. FALLBACK IMAGE (jika gagal load)
// ==========================================

export const Example10 = () => {
    const [imgSrc, setImgSrc] = React.useState(flutterLogo);

    const handleError = () => {
        // Fallback ke gambar default
        setImgSrc('/placeholder.png');
    };

    return (
        <img
            src={imgSrc}
            alt="Image with fallback"
            onError={handleError}
        />
    );
};

// ==========================================
// TIPS & BEST PRACTICES
// ==========================================

/**
 * ✅ DO's:
 * - Import gambar yang sering digunakan di bagian atas file
 * - Gunakan alt text yang deskriptif untuk accessibility
 * - Kompres gambar sebelum digunakan (< 500KB)
 * - Gunakan format yang tepat (PNG untuk logo, JPG untuk foto, WebP untuk modern)
 * - Gunakan lazy loading untuk gambar di bawah fold
 * 
 * ❌ DON'Ts:
 * - Jangan hardcode path string untuk asset lokal
 * - Jangan gunakan gambar yang terlalu besar (> 2MB)
 * - Jangan lupa menambahkan alt text
 * - Jangan import semua gambar jika tidak digunakan
 */

// ==========================================
// CONTOH PENGGUNAAN DALAM SLIDE
// ==========================================

export const SlideExample = () => (
    <div className="flex flex-col h-full">
        <h2 className="text-4xl font-bold mb-8">What is Flutter?</h2>

        <div className="flex gap-12">
            {/* Content */}
            <div className="flex-1">
                <ul className="space-y-4">
                    <li>Open-source UI toolkit</li>
                    <li>Cross-platform development</li>
                    <li>Built with Dart language</li>
                </ul>
            </div>

            {/* Image */}
            <div className="w-1/3 flex items-center justify-center">
                <img
                    src={flutterLogo}
                    alt="Flutter Logo"
                    className="max-h-[300px] object-contain rounded-2xl shadow-lg"
                />
            </div>
        </div>
    </div>
);

export default {
    Example1,
    Example2,
    Example3,
    Example4,
    Example5,
    Example7,
    Example8,
    Example9,
    Example10,
    SlideExample
};
