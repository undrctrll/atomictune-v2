import type { ElementType } from "react";

// ─── Film ─────────────────────────────────────────────────────────────
export interface Film {
    title: string;
    year: string;
    genre: string;
    rating: number;
    desc: string;
    poster: string;
}

// ─── Career ───────────────────────────────────────────────────────────
export interface Career {
    icon: ElementType;
    title: string;
    desc: string;
}

// ─── Navigation ───────────────────────────────────────────────────────
export interface NavItem {
    label: string;
    href: string;
}
