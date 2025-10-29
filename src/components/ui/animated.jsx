import React, { forwardRef, useState, useEffect } from 'react';
import { cn } from './utils';
import hooks from '../hooks/useScrollAnimation';

const { useScrollAnimation, useMouseParallax } = hooks;


export const AnimatedElement = forwardRef(function AnimatedElement(
  {
    className,
    animation = 'fade',
    delay = 0,
    children,
    triggerOnce = true,
    ...props
  },
  ref
) {
  const { elementRef, isInView } = useScrollAnimation({ triggerOnce });

  const getAnimationClass = () => {
    if (!isInView) return 'opacity-0 translate-y-8';
    switch (animation) {
      case 'fade':
        return 'animate-fade-in';
      case 'slideUp':
        return 'animate-slide-up';
      case 'slideLeft':
        return 'animate-slide-in-left';
      case 'slideRight':
        return 'animate-slide-in-right';
      case 'scale':
        return 'animate-scale-in';
      case 'float':
        return 'animate-float';
      default:
        return 'animate-fade-in';
    }
  };

  return (
    <div
      ref={(node) => {
        elementRef.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      className={cn(
        'transition-all duration-700 ease-out',
        getAnimationClass(),
        className
      )}
      style={{ animationDelay: `${delay}ms` }}
      {...props}
    >
      {children}
    </div>
  );
});

export const ParallaxCard = forwardRef(function ParallaxCard(
  { className, intensity = 1, children, ...props },
  ref
) {
  const { elementRef, mousePosition } = useMouseParallax();

  return (
    <div
      ref={(node) => {
        elementRef.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      className={cn('transition-transform duration-300 ease-out', className)}
      style={{
        transform: `perspective(1000px) rotateX(${mousePosition.y * intensity * 0.1}deg) rotateY(${mousePosition.x * intensity * 0.1}deg) translateZ(0)`,
      }}
      {...props}
    >
      {children}
    </div>
  );
});

export const HoverGlow = forwardRef(function HoverGlow(
  { className, glowColor = 'luxury-gold', children, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn(
        'relative group cursor-pointer transition-all duration-500',
        'hover:scale-105 hover:shadow-luxury',
        'before:absolute before:inset-0 before:rounded-inherit before:bg-gradient-to-r',
        'before:from-transparent before:via-luxury-gold/20 before:to-transparent',
        'before:opacity-0 before:transition-opacity before:duration-500',
        'hover:before:opacity-100 before:-z-10',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

export const FloatingElement = ({ className, children, ...props }) => {
  return (
    <div className={cn('animate-float', className)} {...props}>
      {children}
    </div>
  );
};

export const PulsingElement = ({ className, children, ...props }) => {
  return (
    <div className={cn('animate-pulse-slow', className)} {...props}>
      {children}
    </div>
  );
};

export const Typewriter = ({ text, speed = 100, className }) => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + text[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, speed);

      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text, speed]);

  return (
    <span className={cn('inline-block', className)}>
      {displayText}
      <span className="animate-pulse">|</span>
    </span>
  );
};

export default {
  AnimatedElement,
  ParallaxCard,
  HoverGlow,
  FloatingElement,
  PulsingElement,
  Typewriter
};
