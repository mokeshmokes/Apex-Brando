/**
 * MODULE 5 — OUR SOCIAL MEDIA GROWTH SYSTEM
 * Premium 3D Curved Media Carousel (Panorama Scene Effect)
 * 
 * Matches reference visual design with full interactivity, drag, touch swipe,
 * 3D perspective, ambient warm lighting, and infinite loop.
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import { socialMediaGrowthContent } from '../../data/socialMediaGrowth';
import VideoEmbedCard from './VideoEmbedCard';
import './ResultsSection.css';

const CARD_STEP_PX = 240; // Pixels per card shift during drag

const ResultsSection = () => {
    const mediaItems = socialMediaGrowthContent.mediaItems;
    const [activeIndex, setActiveIndex] = useState(3); // Start with active index 3 (the center cyclist card)
    const [dragOffset, setDragOffset] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    const dragStartXRef = useRef(0);
    const lastXRef = useRef(0);
    const lastTimeRef = useRef(0);
    const velocityRef = useRef(0);
    const currentDragOffsetRef = useRef(0);
    const containerRef = useRef(null);
    const autoPlayTimerRef = useRef(null);

    const totalCards = mediaItems.length;

    // Continuous float index including current drag state
    const continuousIndex = activeIndex - (dragOffset / CARD_STEP_PX);

    // Smooth auto-play timer
    const startAutoPlay = useCallback(() => {
        if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
        autoPlayTimerRef.current = setInterval(() => {
            if (!isDragging && !isHovered) {
                setActiveIndex((prev) => prev + 1);
            }
        }, 4000);
    }, [isDragging, isHovered]);

    useEffect(() => {
        startAutoPlay();
        return () => {
            if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
        };
    }, [startAutoPlay]);

    // Drag handlers with velocity momentum
    const handlePointerDown = (e) => {
        setIsDragging(true);
        const x = e.clientX || (e.touches && e.touches[0].clientX) || 0;
        dragStartXRef.current = x;
        lastXRef.current = x;
        lastTimeRef.current = performance.now();
        velocityRef.current = 0;
        currentDragOffsetRef.current = 0;
        setDragOffset(0);
        if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    };

    const handlePointerMove = (e) => {
        if (!isDragging) return;
        const currentX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
        const now = performance.now();
        const dt = now - lastTimeRef.current;
        if (dt > 0) {
            velocityRef.current = (currentX - lastXRef.current) / dt;
        }
        lastXRef.current = currentX;
        lastTimeRef.current = now;

        const deltaX = currentX - dragStartXRef.current;
        currentDragOffsetRef.current = deltaX;
        setDragOffset(deltaX);
    };

    const handlePointerUp = () => {
        if (!isDragging) return;
        setIsDragging(false);

        const deltaX = currentDragOffsetRef.current;
        const momentum = velocityRef.current * 150;
        const indexShift = Math.round((-deltaX - momentum) / CARD_STEP_PX);

        if (indexShift !== 0) {
            setActiveIndex((prev) => prev + indexShift);
        }

        setDragOffset(0);
        currentDragOffsetRef.current = 0;
        velocityRef.current = 0;
        startAutoPlay();
    };    // Calculate exact Panoramic 3D Curved Scene transform for card at relative offset
    const getCard3DStyles = (diff) => {
        const absDiff = Math.abs(diff);
        const sign = diff < 0 ? -1 : 1;

        let translateX = 0;
        let translateZ = 0;
        let scale = 1;
        let rotateY = 0;
        let zIndex = 10;
        const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
        const w = typeof window !== 'undefined' ? window.innerWidth : 1536;

        let W_b = 200;
        if (isMobile) {
            W_b = 120;
        } else if (w < 1024) {
            W_b = 140;
        } else if (w < 1280) {
            W_b = 155;
        } else if (w < 1440) {
            W_b = 180;
        } else {
            W_b = 200;
        }

        const D = 1200; // perspective depth
        const M = isMobile ? 12 : Math.max(50, Math.min(85, w * 0.052)); // safe margin from screen edge

        const KEY_POSITIONS = isMobile ? [
            { scale: 0.70, rotateY: 0,  translateZ: -80 },
            { scale: 0.76, rotateY: 4,  translateZ: -50 },
            { scale: 0.88, rotateY: 9,  translateZ: -20 },
            { scale: 1.00, rotateY: 15, translateZ: 0 }
        ] : [
            { scale: 0.70, rotateY: 0,  translateZ: -120 },
            { scale: 0.76, rotateY: 4,  translateZ: -80 },
            { scale: 0.88, rotateY: 9,  translateZ: -30 },
            { scale: 1.00, rotateY: 15, translateZ: 0 }
        ];

        const getHalfWidth = (pos) => {
            const rad = (pos.rotateY * Math.PI) / 180;
            const depthFactor = D / (D - pos.translateZ);
            return 0.5 * W_b * pos.scale * Math.cos(rad) * depthFactor;
        };

        const H0 = getHalfWidth(KEY_POSITIONS[0]);
        const H1 = getHalfWidth(KEY_POSITIONS[1]);
        const H2 = getHalfWidth(KEY_POSITIONS[2]);
        const H3 = getHalfWidth(KEY_POSITIONS[3]);

        // Max screen boundary for outer card
        const maxScr = (w / 2) - M;

        // Dynamic gap solving:
        // H0 + 2*H1 + 2*H2 + H3 + 3*gap = maxScr - H3
        // 3*gap = maxScr - H0 - 2*H1 - 2*H2 - 2*H3
        const gap = Math.max(isMobile ? 12 : 20, (maxScr - H0 - 2*H1 - 2*H2 - 2*H3) / 3);

        // Screen center offsets (cumulative distances)
        const X_scr = [
            0,
            H0 + H1 + gap,
            (H0 + H1 + gap) + H1 + H2 + gap,
            ((H0 + H1 + gap) + H1 + H2 + gap) + H2 + H3 + gap
        ];

        const lerp = (v0, v1, t) => v0 + t * (v1 - v0);

        let xScreen = 0;
        let opacity = 1;
        const idx = Math.floor(absDiff);
        const t = absDiff - idx;

        if (idx === 0) {
            xScreen = lerp(X_scr[0], X_scr[1], t);
            scale = lerp(KEY_POSITIONS[0].scale, KEY_POSITIONS[1].scale, t);
            rotateY = lerp(KEY_POSITIONS[0].rotateY, KEY_POSITIONS[1].rotateY, t);
            translateZ = lerp(KEY_POSITIONS[0].translateZ, KEY_POSITIONS[1].translateZ, t);
            zIndex = 20 - Math.round(absDiff * 4);
        } else if (idx === 1) {
            xScreen = lerp(X_scr[1], X_scr[2], t);
            scale = lerp(KEY_POSITIONS[1].scale, KEY_POSITIONS[2].scale, t);
            rotateY = lerp(KEY_POSITIONS[1].rotateY, KEY_POSITIONS[2].rotateY, t);
            translateZ = lerp(KEY_POSITIONS[1].translateZ, KEY_POSITIONS[2].translateZ, t);
            zIndex = 16 - Math.round((absDiff - 1) * 4);
        } else if (idx === 2) {
            xScreen = lerp(X_scr[2], X_scr[3], t);
            scale = lerp(KEY_POSITIONS[2].scale, KEY_POSITIONS[3].scale, t);
            rotateY = lerp(KEY_POSITIONS[2].rotateY, KEY_POSITIONS[3].rotateY, t);
            translateZ = lerp(KEY_POSITIONS[2].translateZ, KEY_POSITIONS[3].translateZ, t);
            zIndex = 12 - Math.round((absDiff - 2) * 4);
        } else {
            // idx >= 3
            xScreen = X_scr[3] + (absDiff - 3) * (X_scr[3] - X_scr[2]);
            scale = KEY_POSITIONS[3].scale;
            rotateY = KEY_POSITIONS[3].rotateY;
            translateZ = KEY_POSITIONS[3].translateZ;
            zIndex = 5;
            opacity = Math.max(0, 1 - (absDiff - 3.0) * 3.3);
        }

        translateX = sign * xScreen * ((D - translateZ) / D);
        rotateY = -sign * rotateY; // Inward rotation sign: Left is positive (+rotateY), Right is negative (-rotateY)

        let transition = undefined;

        if (absDiff > 3.3) {
            opacity = 0;
            transition = 'none';
        }

        const cardWidth = W_b;
        const cardHeight = Math.round(W_b / 0.61);

        return {
            transform: `translate(-50%, -50%) translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
            zIndex,
            opacity,
            transition,
            width: `${cardWidth}px`,
            height: `${cardHeight}px`
        };
    };

    return (
        <section
            className="module5-section"
            id="social-growth"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Ambient Background Warm Glow */}
            <div className="module5-ambient-glow" />

            {/* 3D Curved Carousel Viewport */}
            <div
                className={`module5-carousel-viewport ${isDragging ? 'is-dragging' : ''}`}
                ref={containerRef}
                onMouseDown={handlePointerDown}
                onMouseMove={handlePointerMove}
                onMouseUp={handlePointerUp}
                onMouseLeave={handlePointerUp}
                onTouchStart={handlePointerDown}
                onTouchMove={handlePointerMove}
                onTouchEnd={handlePointerUp}
            >
                <div className="module5-carousel-stage">
                    {mediaItems.map((card, idx) => {
                        // Calculate normalized circular distance diff between idx and continuousIndex
                        let diff = ((idx - continuousIndex) % totalCards + totalCards) % totalCards;
                        if (diff > totalCards / 2) {
                            diff -= totalCards;
                        }
                        const style = getCard3DStyles(diff);
                        const absDiff = Math.abs(diff);
                        const isActive = Math.round(absDiff) === 0;

                        return (
                            <div
                                key={card.id}
                                className={`module5-media-card ${isActive ? 'is-active' : ''}`}
                                style={style}
                                onClick={() => {
                                    if (!isDragging) {
                                        const shift = Math.round(diff);
                                        setActiveIndex((prev) => prev + shift);
                                    }
                                }}
                            >
                                {card.mediaType === 'youtube' ? (
                                    <VideoEmbedCard card={card} isActive={isActive} />
                                ) : (
                                    <img
                                        src={card.image}
                                        alt={card.alt}
                                        className="module5-card-img"
                                        draggable={false}
                                    />
                                )}

                                {/* Overlay ensures click/drag always works smoothly and prevents YouTube UI interruption */}
                                <div className="module5-card-click-shield" />

                                <div className="module5-card-overlay">
                                    <span className="module5-card-tag">{card.tag}</span>
                                    <h4 className="module5-card-title">{card.title}</h4>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default ResultsSection;
