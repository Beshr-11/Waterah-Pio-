// src/components/GlassCard.tsx
import React from 'react';

interface GlassCardProps {
    children: React.ReactNode;
    className?: string;
}

/**
 * =========================================================================
 * REVISED SOLUTION: Simplified GlassCard Component
 * =========================================================================
 *
 * THE REASONING:
 * To solve the issues in both development and production, we are moving all styling logic
 * back into the `index.css` file. This includes the fallbacks for browsers that do not
 * support `backdrop-filter`.
 *
 * This component is now simplified to be a "dumb" presentational component. It no longer
 * needs to perform its own feature detection using JavaScript (`CSS.supports()`).
 *
 * ADVANTAGES:
 * 1.  **Single Source of Truth:** All glass-card styling, including fallbacks, is now
 * managed purely by CSS, which is easier to maintain.
 * 2.  **Improved Robustness:** A pure CSS approach using `@supports` is often more
 * resilient to production build optimizations than mixing JS-based style injection
 * and external stylesheets.
 * 3.  **Cleaner Code:** The component is now much simpler and solely responsible for
 * rendering its children within the designated container.
 */
const GlassCard: React.FC<GlassCardProps> = ({ children, className = '' }) => {
    // This div simply applies the `.glass-card` class. All the complex logic,
    // including the blur effect, theming, and fallbacks, is now handled
    // entirely within the `index.css` stylesheet.
    return (
        <div className={`glass-card ${className}`}>
            {children}
        </div>
    );
};

export default GlassCard;

