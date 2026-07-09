import {
    Target,
    FileText,
    Video,
    Scissors,
    Share2,
    MessageCircle,
    TrendingUp,
    Users,
    Zap,
    CheckCircle,
    Clock,
    BarChart,
    Package,
} from 'lucide-react';

// Controlled icon mapping for Package features
// Only uses verified Lucide React icons
export const packageIconMap = {
    Target: Target,
    FileText: FileText,
    Video: Video,
    Scissors: Scissors,
    Share2: Share2,
    MessageCircle: MessageCircle,
    TrendingUp: TrendingUp,
    Users: Users,
    Zap: Zap,
    CheckCircle: CheckCircle,
    Clock: Clock,
    BarChart: BarChart,
};

// Fallback icon if iconName doesn't match
export const fallbackPackageIcon = Package;

// Get icon component by name
export const getPackageIcon = (iconName) => {
    return packageIconMap[iconName] || fallbackPackageIcon;
};
