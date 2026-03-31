import { MapPin, Mail, Phone } from "lucide-react";
import type { ElementType } from "react";

export interface ContactInfo {
    icon: ElementType;
    text: string;
}

export const contactInfo: ContactInfo[] = [
    { icon: MapPin, text: "Jakarta, Indonesia" },
    { icon: Mail, text: "hello@atomictune.com" },
    { icon: Phone, text: "+62 812 3456 7890" },
];
