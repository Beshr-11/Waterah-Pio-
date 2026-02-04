// src/components/CustomAnimatedBackground.tsx

import React, { useMemo } from 'react';

/**
 * In a real Vite + React project, you would import your SVG like this:
 * import DefaultShape from '../assets/rectaingle.svg?react';
 *
 * Since we don't have the file available in this environment,
 * we'll define a component that mimics the imported SVG's content
 * based on the provided XML data.
 */
const DefaultShape: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 2560 1440" {...props}>
        <g>
            <path
                d="m 0,0 291.245,-228.959 c 0,0 97.75,-91.299 -19.324,-152.858 L -63.208,-508.666 c 0,0 -90.398,-7.105 -102.163,74.519 l 51.669,383.172 c 0,0 42.221,90.071 113.702,50.975"
                transform="matrix(1.3333333,0,0,-1.3333333,1258.9429,399.68267)"
            // The fill color is inherited from the props passed to DefaultShape,
            // allowing dynamic coloring.
            />
        </g>
    </svg>
);


/**
 * @interface CustomBackgroundProps
 * @description Defines the props for the CustomAnimatedBackground component.
 */
export interface CustomBackgroundProps {
    baseColor?: string;
    waveColor?: string;
    shapeColor?: string;
    shapeCount?: number;
    minSize?: number;
    maxSize?: number;
    minSpeed?: number;
    maxSpeed?: number;
    minOpacity?: number;
    maxOpacity?: number;
    /**
     * @property {number} shapeBorderRadius - This prop is kept for backward compatibility
     * but no longer has a visual effect when using custom SVG shapes.
     * It was previously used to round the corners of the generated triangle shapes.
     */
    shapeBorderRadius?: number;
    className?: string;
    children?: React.ReactNode;
    /**
     * @property {React.ComponentType<React.SVGProps<SVGSVGElement>>} customSvg
     * @description A custom SVG component to use for the animated shapes.
     * It should be a React component that accepts standard SVG props (e.g., fill, className).
     * If not provided, it defaults to a pre-defined shape.
     *
     * @example
     * // In your component file:
     * import MyCustomIcon from './assets/my-icon.svg?react';
     * <CustomAnimatedBackground customSvg={MyCustomIcon} />
     */
    customSvg?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

const CustomAnimatedBackground: React.FC<CustomBackgroundProps> = ({
    baseColor = '#ffffff',
    waveColor = '#e0ffff',
    shapeColor = '#4BABE0',
    shapeCount = 15,
    minSize = 50,
    maxSize = 150,
    minSpeed = 10,
    maxSpeed = 25,
    minOpacity = 0.05,
    maxOpacity = 0.15,
    // This prop is kept for backward compatibility but is no longer used visually.
    //shapeBorderRadius = 15,
    className = '',
    children,
    // The customSvg prop defaults to our DefaultShape component.
    customSvg: ShapeComponent = DefaultShape,
}) => {
    const shapes = useMemo(() => {
        return Array.from({ length: shapeCount }).map((_, i) => {
            const size = Math.random() * (maxSize - minSize) + minSize;
            const speed = Math.random() * (maxSpeed - minSpeed) + minSpeed;
            const opacity = Math.random() * (maxOpacity - minOpacity) + minOpacity;

            return {
                id: i,
                top: `${Math.random() * 140 - 20}%`,
                left: `${Math.random() * 140 - 20}%`,
                width: `${size}px`,
                height: 'auto', // Auto-height maintains the SVG's aspect ratio
                opacity: opacity,
                animation: `driftAnimation ${speed}s ease-in-out infinite alternate`,
                animationDelay: `${Math.random() * -speed}s`,
            };
        });
    }, [shapeCount, minSize, maxSize, minSpeed, maxSpeed, minOpacity, maxOpacity]);

    const backgroundStyle: React.CSSProperties = {
        width: '100vw',
        height: '100vh',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: -1,
        overflow: 'hidden',
        background: `linear-gradient(-45deg, ${baseColor}, ${waveColor}, ${baseColor})`,
        backgroundSize: '400% 400%',
        animation: 'waveAnimation 15s ease infinite',
    };

    return (
        <div style={backgroundStyle} className={className}>
            {shapes.map((shape) => (
                <div
                    key={shape.id}
                    style={{
                        position: 'absolute',
                        top: shape.top,
                        left: shape.left,
                        width: shape.width,
                        height: shape.height,
                        opacity: shape.opacity,
                        animation: shape.animation,
                        animationDelay: shape.animationDelay,
                    }}
                >
                    {/* Render the ShapeComponent (either the default or a custom one).
                      We pass the `shapeColor` to the `fill` prop, allowing for dynamic coloring.
                      The component scales proportionally based on its container's width.
                    */}
                    <ShapeComponent
                        fill={shapeColor}
                        style={{
                            width: '100%',
                            height: '100%',
                            display: 'block',
                            transition: 'fill 0.5s ease'
                        }}
                    />
                </div>
            ))}
            {children}
        </div>
    );
};

export default CustomAnimatedBackground;
