import { Camera, Mic, PenTool, Video, Music, Lightbulb } from "lucide-react";
import type { Career } from "@/types";

export const careers: Career[] = [
    {
        icon: Camera,
        title: "Cinematography",
        desc: "Master the art of visual storytelling through camera movement, lighting, and composition.",
    },
    {
        icon: PenTool,
        title: "Screenwriting",
        desc: "Craft compelling narratives and dialogue that captivate audiences worldwide.",
    },
    {
        icon: Video,
        title: "Directing",
        desc: "Lead creative vision from script to screen, guiding every aspect of film production.",
    },
    {
        icon: Mic,
        title: "Voice Acting",
        desc: "Bring animated characters to life through expressive vocal performances.",
    },
    {
        icon: Music,
        title: "Film Scoring",
        desc: "Compose original music that enhances the emotional depth of every scene.",
    },
    {
        icon: Lightbulb,
        title: "Concept Art",
        desc: "Design the visual blueprint for worlds, characters, and stories before production begins.",
    },
];
