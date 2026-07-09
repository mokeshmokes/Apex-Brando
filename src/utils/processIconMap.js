import {
    Search,
    Target,
    FileText,
    Video,
    Scissors,
    Share2,
    MessageCircle,
    TrendingUp,
    Layers,
} from 'lucide-react';

// Controlled icon mapping for Process page
// Only uses verified Lucide React icons
export const processIconMap = {
    Search: Search,
    Target: Target,
    FileText: FileText,
    Video: Video,
    Scissors: Scissors,
    Share2: Share2,
    MessageCircle: MessageCircle,
    TrendingUp: TrendingUp,
};

// Fallback icon if iconName doesn't match
export const fallbackProcessIcon = Layers;

// Get icon component by name
export const getProcessIcon = (iconName) => {
    return processIconMap[iconName] || fallbackProcessIcon;
};
