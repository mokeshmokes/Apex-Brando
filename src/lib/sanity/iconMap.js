import {
    FileText,
    Video,
    Scissors,
    Share2,
    MessageCircle,
    TrendingUp,
    Users,
    Zap,
    Layers,
} from 'lucide-react';

// Controlled icon mapping for Sanity CMS
// Only maps to verified Lucide React icons
export const iconMap = {
    FileText: FileText,
    Video: Video,
    Scissors: Scissors,
    Share2: Share2,
    MessageCircle: MessageCircle,
    TrendingUp: TrendingUp,
    Users: Users,
    Zap: Zap,
    Layers: Layers,
};

// Fallback icon if CMS iconName doesn't match
export const fallbackIcon = Layers;

// Get icon component by name
export const getIconComponent = (iconName) => {
    return iconMap[iconName] || fallbackIcon;
};
