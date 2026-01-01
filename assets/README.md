# Assets Documentation

## 📁 Struktur Folder

```
assets/
├── images/          # Gambar dan ilustrasi
│   ├── flutter_logo.png
│   ├── mobile_dev.png
│   ├── widget_tree.png
│   └── clean_arch.png
└── icons/           # Icon tambahan (opsional)
```

## 🎨 Cara Menggunakan Asset

### 1. **Import Gambar di React/TypeScript**

Ada beberapa cara untuk menggunakan asset dalam proyek Vite + React:

#### Metode 1: Import Langsung (Recommended)
```typescript
import flutterLogo from './assets/images/flutter_logo.png';

// Gunakan dalam JSX
<img src={flutterLogo} alt="Flutter Logo" />
```

#### Metode 2: Public Path (untuk asset di folder public)
```typescript
// Jika file ada di folder public/
<img src="/images/flutter_logo.png" alt="Flutter Logo" />
```

#### Metode 3: Dynamic Import
```typescript
const imagePath = new URL('./assets/images/flutter_logo.png', import.meta.url).href;
<img src={imagePath} alt="Flutter Logo" />
```

### 2. **Menggunakan Asset dalam Slide**

Contoh penggunaan dalam `App.tsx`:

```typescript
// Di bagian atas file
import flutterLogo from './assets/images/flutter_logo.png';
import mobileDev from './assets/images/mobile_dev.png';
import widgetTree from './assets/images/widget_tree.png';
import cleanArch from './assets/images/clean_arch.png';

// Dalam data slide
const slides: SlideData[] = [
  {
    id: 3,
    type: 'content',
    title: 'What is Flutter?',
    content: [...],
    image: flutterLogo  // Gunakan imported image
  },
  // ...
];
```

### 3. **Optimasi Asset dengan Vite**

Vite secara otomatis:
- ✅ Mengoptimasi ukuran gambar
- ✅ Menambahkan hash untuk cache busting
- ✅ Mengkonversi path menjadi URL yang benar

### 4. **Best Practices**

1. **Format Gambar:**
   - PNG untuk logo dan grafik dengan transparansi
   - JPG untuk foto
   - SVG untuk icon dan ilustrasi vektor
   - WebP untuk gambar modern dengan kompresi lebih baik

2. **Ukuran File:**
   - Kompres gambar sebelum digunakan
   - Gunakan tools seperti TinyPNG atau ImageOptim
   - Target: < 500KB per gambar

3. **Naming Convention:**
   - Gunakan lowercase
   - Pisahkan kata dengan underscore: `flutter_logo.png`
   - Deskriptif dan jelas

## 📦 Asset yang Tersedia

| File | Deskripsi | Ukuran Rekomendasi |
|------|-----------|-------------------|
| `flutter_logo.png` | Logo Flutter official | 200x200px |
| `mobile_dev.png` | Ilustrasi mobile development | 400x400px |
| `widget_tree.png` | Diagram widget tree | 600x400px |
| `clean_arch.png` | Diagram clean architecture | 600x400px |

## 🔧 Menambahkan Asset Baru

1. Simpan file di folder yang sesuai (`images/` atau `icons/`)
2. Import di file yang membutuhkan
3. Gunakan dalam komponen

```typescript
import myNewImage from './assets/images/my_new_image.png';
```

## 🌐 External Assets (CDN)

Untuk gambar dari URL eksternal, langsung gunakan URL:

```typescript
{
  image: 'https://storage.googleapis.com/cms-storage-bucket/0dbfcc7a595a919641b.png'
}
```

## 💡 Tips

- Gunakan lazy loading untuk gambar besar
- Pertimbangkan menggunakan `<picture>` tag untuk responsive images
- Gunakan CSS untuk styling gambar (border-radius, shadow, dll)
