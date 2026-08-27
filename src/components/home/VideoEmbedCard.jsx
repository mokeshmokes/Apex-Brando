import React from 'react';

// Regex for extracting YouTube video ID from standard, shorts, or embed URLs
const YOUTUBE_REGEX = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=|\/shorts\/)([^#\&\?]*).*/;

const extractYouTubeId = (url) => {
    if (!url) return null;
    let urlStr = url.trim();
    if (!/^https?:\/\//i.test(urlStr)) {
        urlStr = 'https://' + urlStr;
    }
    try {
        const parsed = new URL(urlStr);
        if (parsed.hostname === 'youtu.be' || parsed.hostname.endsWith('.youtu.be')) {
            return parsed.pathname.slice(1).split(/[?#]/)[0];
        }
        if (parsed.hostname.includes('youtube.com')) {
            const pathParts = parsed.pathname.split('/');
            if (pathParts[1] === 'embed' || pathParts[1] === 'shorts') {
                return pathParts[2].split(/[?#]/)[0];
            }
            if (parsed.searchParams.has('v')) {
                return parsed.searchParams.get('v');
            }
        }
    } catch (e) {
        // Fallback to regex
    }
    const match = urlStr.match(YOUTUBE_REGEX);
    return (match && match[2].length === 11) ? match[2] : null;
};

const VideoEmbedCard = ({ card }) => {
    const mediaUrl = card.mediaUrl || '';
    const videoId = extractYouTubeId(mediaUrl);

    if (!videoId) {
        return (
            <div className="module5-media-card-error">
                <div className="module5-error-content">
                    <span>Video Link Error</span>
                </div>
            </div>
        );
    }

    // Clean YouTube embed parameters:
    // - autoplay=1: start immediately
    // - mute=1: allow browser autoplay
    // - loop=1: repeat indefinitely
    // - playlist=${videoId}: required by YouTube Embed API for single video looping
    // - controls=0: hide player controls bar
    // - playsinline=1: keep inline playback
    // - rel=0: no external video recommendations
    // - disablekb=1: disable keyboard shortcuts
    // - modestbranding=1: minimal branding
    // - iv_load_policy=3: hide annotations
    // - fs=0: hide fullscreen icon
    const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&playsinline=1&rel=0&disablekb=1&modestbranding=1&iv_load_policy=3&fs=0`;

    return (
        <div className="module5-video-card-container">
            <iframe
                src={embedUrl}
                title={card.title || 'Video'}
                className="module5-video-iframe"
                allow="autoplay; encrypted-media; gyroscope; picture-in-picture"
                tabIndex="-1"
                loading="eager"
            />
        </div>
    );
};

export default React.memo(VideoEmbedCard);
