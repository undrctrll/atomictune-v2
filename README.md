# AtomicTune — Film Production Studio

Website resmi AtomicTune, sebuah studio produksi film kreatif yang berdedikasi menghadirkan pengalaman sinematik yang memukau secara visual dan emosional.

## Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + shadcn/ui
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Package Manager**: pnpm

## Struktur Project

```
src/
├── components/
│   ├── sections/        # Section komponen halaman utama
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── FilmsSection.tsx
│   │   ├── CareerSection.tsx
│   │   └── ContactSection.tsx
│   ├── ui/              # shadcn/ui components
│   ├── CursorEffect.tsx
│   ├── Footer.tsx
│   ├── LoginDialog.tsx
│   └── Navbar.tsx
├── data/                # Data layer (film, karir, navigasi, dll.)
├── hooks/               # Custom React hooks
├── lib/                 # Utility dari shadcn
├── pages/               # Halaman aplikasi
├── types/               # TypeScript interfaces & types
└── utils/               # Shared utility functions
```

## Menjalankan Lokal

```bash
pnpm install
pnpm run dev
```

## Fitur

- Animated hero section dengan statistik studio
- Galeri film interaktif dengan hover card dan modal detail
- Section layanan dan karir kreatif
- Form kontak dengan validasi
- Login / Register dialog
- Custom cursor dengan particle effect
- Responsive design (mobile-first)
- Smooth scroll navigation
