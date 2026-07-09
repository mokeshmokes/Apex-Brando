// Icon mapping utility
import {
    MessageSquare,
    FileText,
    Search,
    Target,
    Mail,
    Code,
    TrendingUp,
    Users,
    Zap,
    Award
} from 'lucide-react';

const iconMap = {
    MessageSquare,
    FileText,
    Search,
    Target,
    Mail,
    Code,
    TrendingUp,
    Users,
    Zap,
    Award
};

export const getIconComponent = (iconName) => {
    return iconMap[iconName] || MessageSquare; // Default fallback
};
