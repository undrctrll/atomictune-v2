import { Film, Palette, Clapperboard, Sparkles } from "lucide-react";
import type { Career } from "@/types";

// Reusing the Career shape (icon + title + desc) for services
export const services: Career[] = [
    {
        icon: Film,
        title: "Film Production",
        desc: "End-to-end film production from concept to final cut with cutting-edge technology.",
    },
    {
        icon: Palette,
        title: "Visual Effects",
        desc: "Award-winning VFX that bring impossible worlds to life with stunning realism.",
    },
    {
        icon: Clapperboard,
        title: "Post Production",
        desc: "Professional editing, color grading, and sound design for cinematic perfection.",
    },
    {
        icon: Sparkles,
        title: "Animation",
        desc: "Beautiful 2D and 3D animation crafted by world-class artists and storytellers.",
    },
];
