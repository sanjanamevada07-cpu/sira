import { useEffect, useRef, useState } from 'react';

/**
 * A custom hook to reveal elements when they enter the viewport.
 * @param {Object} options - IntersectionObserver options
 * @returns {[RefObject, boolean]} - [Ref to attach to the element, whether it's visible]
 */
const useScrollReveal = (options = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }) => {
    const [isVisible, setIsVisible] = useState(false);
    const elementRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                // Once it's visible, we can stop observing if we only want one-time reveal
                if (elementRef.current) {
                    observer.unobserve(elementRef.current);
                }
            }
        }, options);

        const currentElement = elementRef.current;
        if (currentElement) {
            observer.observe(currentElement);
        }

        return () => {
            if (currentElement) {
                observer.unobserve(currentElement);
            }
        };
    }, [options]);

    return [elementRef, isVisible];
};

export default useScrollReveal;
