import {
  useLayoutEffect,
  useRef,
  useCallback,
  type ReactNode,
} from "react";
import Lenis from "lenis";

export const ScrollStackItem = ({
  children,
  itemClassName = "",
}: {
  children: ReactNode;
  itemClassName?: string;
}) => (
  <div
    className={`scroll-stack-card relative w-full h-80 my-8 p-12 rounded-brutal shadow-brutal border-2 border-dark bg-white box-border origin-top will-change-transform ${itemClassName}`.trim()}
    style={{
      backfaceVisibility: "hidden",
      transformStyle: "preserve-3d",
    }}
  >
    {children}
  </div>
);

interface ScrollStackProps {
  children: ReactNode;
  className?: string;
  itemDistance?: number;
  itemScale?: number;
  itemStackDistance?: number;
  stackPosition?: string | number;
  scaleEndPosition?: string | number;
  baseScale?: number;
  scaleDuration?: number;
  rotationAmount?: number;
  blurAmount?: number;
  useWindowScroll?: boolean;
  onStackComplete?: () => void;
}

const ScrollStack = ({
  children,
  className = "",
  itemDistance = 100, // Distance between items in the flow before stacking
  itemScale = 0.03, // Scale difference between stacked items
  itemStackDistance = 30, // Distance between items when stacked
  stackPosition = "20%", // Where on screen items start stacking (top offset)
  scaleEndPosition = "10%", // Where the scaling effect ends
  baseScale = 0.85, // Scale of the furthest item
  scaleDuration = 0.5,
  rotationAmount = 0,
  blurAmount = 0,
  useWindowScroll = false,
  onStackComplete,
}: ScrollStackProps) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const stackCompletedRef = useRef(false);
  const animationFrameRef = useRef<number | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const cardsRef = useRef<HTMLElement[]>([]);
  const lastTransformsRef = useRef(new Map());
  const isUpdatingRef = useRef(false);

  const calculateProgress = useCallback(
    (scrollTop: number, start: number, end: number) => {
      if (scrollTop < start) return 0;
      if (scrollTop > end) return 1;
      return (scrollTop - start) / (end - start);
    },
    []
  );

  const parsePercentage = useCallback(
    (value: string | number, containerHeight: number) => {
      if (typeof value === "string" && value.includes("%")) {
        return (parseFloat(value) / 100) * containerHeight;
      }
      return value as number;
    },
    []
  );

  const getScrollData = useCallback(() => {
    if (useWindowScroll) {
      return {
        scrollTop: window.scrollY,
        containerHeight: window.innerHeight,
        scrollContainer: document.documentElement,
      };
    } else {
      const scroller = scrollerRef.current;
      if (!scroller)
        return {
          scrollTop: 0,
          containerHeight: 0,
          scrollContainer: document.documentElement,
        };
      return {
        scrollTop: scroller.scrollTop,
        containerHeight: scroller.clientHeight,
        scrollContainer: scroller,
      };
    }
  }, [useWindowScroll]);

  const getElementOffset = useCallback(
    (element: HTMLElement) => {
      if (useWindowScroll) {
        const rect = element.getBoundingClientRect();
        return rect.top + window.scrollY;
      } else {
        return element.offsetTop;
      }
    },
    [useWindowScroll]
  );

  const updateCardTransforms = useCallback(() => {
    if (!cardsRef.current.length || isUpdatingRef.current) return;

    isUpdatingRef.current = true;

    const { scrollTop, containerHeight } = getScrollData();
    const stackPositionPx = parsePercentage(stackPosition, containerHeight);
    const scaleEndPositionPx = parsePercentage(
      scaleEndPosition,
      containerHeight
    );

    const endElement = useWindowScroll
      ? (document.querySelector(".scroll-stack-end") as HTMLElement)
      : (scrollerRef.current?.querySelector(".scroll-stack-end") as HTMLElement);

    const endElementTop = endElement ? getElementOffset(endElement) : 0;

    cardsRef.current.forEach((card, i) => {
      if (!card) return;

      const cardTop = getElementOffset(card);
      
      // Adjusted trigger calculations to smooth out the stacking
      const pinStart = cardTop - stackPositionPx - itemStackDistance * i;
      // The pin ends when the card would naturally scroll out or when section ends
      // We want to keep it pinned until the end of the section
      const pinEnd = endElementTop - containerHeight / 2 - (cardsRef.current.length - i) * itemStackDistance;

      const triggerStart = pinStart;
      const triggerEnd = pinStart + containerHeight * 0.5; // Scale animation duration

      const scaleProgress = calculateProgress(
        scrollTop,
        triggerStart,
        triggerEnd
      );
      
      // Scale from 1 down to target scale as it goes up the stack?
      // Or scale from base up to 1?
      // Originally: const targetScale = baseScale + i * itemScale; 
      // This implies items at the bottom of stack (higher i) have Scale ~ 1? No.
      // Usually items in back are smaller. `i` is index in list.
      // 0 is first card (top of stack). 
      
      // Let's assume as card goes UP (scroll down), it enters the stack. 
      // When pinned, it should start shrinking? or stay same?
      
      // With itemScale positive, higher index (later items) are larger?
      // Let's trust the logic:
      const targetScale = baseScale + i * itemScale; 
      // This logic seems to make later items larger. 
      // For a "stack underneath" effect, usually first items become smaller as they move up.
      
      // Let's invert the scale logic for a "stacking on top" or "stacking behind" feel.
      // If we want them to stack visibly, usually previous items stay and shrink/fade.
      // But here each item scrolls INTO view.
      
      // Let's stick to the delivered code logic first.
      const scale = 1 - scaleProgress * (1 - targetScale);
      
      const rotation = rotationAmount
        ? i * rotationAmount * scaleProgress
        : 0;

      let blur = 0;
      if (blurAmount) {
        let topCardIndex = 0;
        // Find which card is currently "active" or top of visible stack
        for (let j = 0; j < cardsRef.current.length; j++) {
           const jCard = cardsRef.current[j];
          const jCardTop = getElementOffset(jCard);
          const jPinStart = jCardTop - stackPositionPx - itemStackDistance * j;
           // If we scrolled past its pin start, it's in the stack
          if (scrollTop >= jPinStart) {
            topCardIndex = j;
          }
        }

        // If this card is behind the top card (lower index), blur it
        // Wait, if 0 is top of DOM, it's first to pin. 
        // So 0 is "deepest" in stack visually if others cover it? 
        // Or is 0 on top? z-index?
        // We usually want higher z-index for later items or earlier items depending on effect.
        
        if (i < topCardIndex) {
          const depthInStack = topCardIndex - i;
          blur = Math.max(0, depthInStack * blurAmount);
        }
      }

      let translateY = 0;
      const isPinned = scrollTop >= pinStart && scrollTop <= pinEnd;

      if (isPinned) {
        translateY =
          scrollTop - cardTop + stackPositionPx + itemStackDistance * i;
      } else if (scrollTop > pinEnd) {
        translateY =
          pinEnd - cardTop + stackPositionPx + itemStackDistance * i;
      }

      const newTransform = {
        translateY: Math.round(translateY * 100) / 100,
        scale: Math.round(scale * 1000) / 1000,
        rotation: Math.round(rotation * 100) / 100,
        blur: Math.round(blur * 100) / 100,
      };

      const lastTransform = lastTransformsRef.current.get(i);
      const hasChanged =
        !lastTransform ||
        Math.abs(lastTransform.translateY - newTransform.translateY) > 0.1 ||
        Math.abs(lastTransform.scale - newTransform.scale) > 0.001 ||
        Math.abs(lastTransform.rotation - newTransform.rotation) > 0.1 ||
        Math.abs(lastTransform.blur - newTransform.blur) > 0.1;

      if (hasChanged) {
        const transform = `translate3d(0, ${newTransform.translateY}px, 0) scale(${newTransform.scale}) rotate(${newTransform.rotation}deg)`;
        const filter =
          newTransform.blur > 0 ? `blur(${newTransform.blur}px)` : "";

        card.style.transform = transform;
        card.style.filter = filter;
        
        // Z-Index handling to ensure correct stacking order
        card.style.zIndex = `${i}`;

        lastTransformsRef.current.set(i, newTransform);
      }

      if (i === cardsRef.current.length - 1) {
        const isInView = scrollTop >= pinStart && scrollTop <= pinEnd;
        if (isInView && !stackCompletedRef.current) {
          stackCompletedRef.current = true;
          onStackComplete?.();
        } else if (!isInView && stackCompletedRef.current) {
          stackCompletedRef.current = false;
        }
      }
    });

    isUpdatingRef.current = false;
  }, [
    itemScale,
    itemStackDistance,
    stackPosition,
    scaleEndPosition,
    baseScale,
    rotationAmount,
    blurAmount,
    useWindowScroll,
    onStackComplete,
    calculateProgress,
    parsePercentage,
    getScrollData,
    getElementOffset,
  ]);

  const handleScroll = useCallback(() => {
    updateCardTransforms();
  }, [updateCardTransforms]);

  const setupLenis = useCallback(() => {
    if (useWindowScroll) {
      // If using window scroll, we assume specific config or global lenis.
      // But for this component to work isolated, we might want to attach listener to window
      // WITHOUT hijacking the whole scroll if possible, or use the provided Lenis.
      // The provided code instantiates Lenis on window.
      
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 2,
        infinite: false,
        wheelMultiplier: 1,
        // lerp: 0.1, // Deprecated in V3? Check types.
        syncTouch: true,
        syncTouchLerp: 0.075,
      });

      lenis.on("scroll", handleScroll);

      const raf = (time: number) => {
        lenis.raf(time);
        animationFrameRef.current = requestAnimationFrame(raf);
      };
      animationFrameRef.current = requestAnimationFrame(raf);

      lenisRef.current = lenis;
      return lenis;
    } else {
      const scroller = scrollerRef.current;
      if (!scroller) return;

      const lenis = new Lenis({
        wrapper: scroller,
        content: scroller.querySelector(".scroll-stack-inner") as HTMLElement,
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 2,
        infinite: false,
        wheelMultiplier: 1,
        // lerp: 0.1,
        syncTouch: true,
        syncTouchLerp: 0.075,
      });

      lenis.on("scroll", handleScroll);

      const raf = (time: number) => {
        lenis.raf(time);
        animationFrameRef.current = requestAnimationFrame(raf);
      };
      animationFrameRef.current = requestAnimationFrame(raf);

      lenisRef.current = lenis;
      return lenis;
    }
  }, [handleScroll, useWindowScroll]);

  useLayoutEffect(() => {
    if (typeof window === 'undefined') return;
    
    // Slight delay to ensure DOM is ready?
    const timer = setTimeout(() => {
        const scroller = scrollerRef.current;
        // If not using window scroll, we need the ref
        if (!useWindowScroll && !scroller) return;

        const cards = Array.from(
        useWindowScroll
            ? document.querySelectorAll(".scroll-stack-card")
            : scroller?.querySelectorAll(".scroll-stack-card") || []
        ) as HTMLElement[];

        cardsRef.current = cards;
        const transformsCache = lastTransformsRef.current;

        cards.forEach((card, i) => {
        if (i < cards.length - 1) {
            // Apply margin bottom to space them out initially
            card.style.marginBottom = `${itemDistance}px`;
        }
        card.style.willChange = "transform, filter";
        card.style.transformOrigin = "top center";
        card.style.backfaceVisibility = "hidden";
        card.style.transform = "translateZ(0)";
        // card.style.webkitTransform = 'translateZ(0)'; // Typescript might complain
        // card.style.perspective = '1000px';
        });

        setupLenis();
        updateCardTransforms();
    }, 100);

    return () => {
      clearTimeout(timer);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (lenisRef.current) {
        lenisRef.current.destroy();
      }
      stackCompletedRef.current = false;
      cardsRef.current = [];
      transformsCache.clear();
      isUpdatingRef.current = false;
    };
  }, [
    itemDistance,
    itemScale,
    itemStackDistance,
    stackPosition,
    scaleEndPosition,
    baseScale,
    scaleDuration,
    rotationAmount,
    blurAmount,
    useWindowScroll,
    onStackComplete,
    setupLenis,
    updateCardTransforms,
  ]);

  // Container styles based on scroll mode
  const containerStyles = useWindowScroll
    ? {
        // Global scroll mode - no overflow constraints
        overscrollBehavior: "contain",
        WebkitOverflowScrolling: "touch" as const, // Typescript cast
        WebkitTransform: "translateZ(0)",
        transform: "translateZ(0)",
      }
    : {
        // Container scroll mode - original behavior
        overscrollBehavior: "contain",
        WebkitOverflowScrolling: "touch" as const,
        scrollBehavior: "smooth" as const,
        WebkitTransform: "translateZ(0)",
        transform: "translateZ(0)",
        willChange: "scroll-position",
      };

  const containerClassName = useWindowScroll
    ? `relative w-full ${className}`.trim()
    : `relative w-full h-full overflow-y-auto overflow-x-visible ${className}`.trim();

  return (
    <div
      className={containerClassName}
      ref={scrollerRef}
      // @ts-ignore
      style={containerStyles}
    >
      <div className="scroll-stack-inner relative">
        {/* We remove hardcoded paddings to let parent control layout */}
        {children}
        {/* Spacer so the last pin can release cleanly */}
        <div className="scroll-stack-end w-full h-px mt-[50vh]" />
      </div>
    </div>
  );
};

export default ScrollStack;
