import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ScrollWordHighlightProps {
  text: string;
  className?: string;
}

export function ScrollWordHighlight({ text, className = "" }: ScrollWordHighlightProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 85%", "end 50%"],
  });

  const words = text.split(" ");

  return (
    <h2 ref={containerRef} className={`flex flex-wrap gap-x-[0.3em] gap-y-[0.1em] ${className}`}>
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = start + 1 / words.length;
        // eslint-disable-next-react-hooks/rules-of-hooks
        const opacity = useTransform(scrollYProgress, [start, end], [0.2, 1]);
        // eslint-disable-next-react-hooks/rules-of-hooks
        const textShadow = useTransform(
          scrollYProgress,
          [start, end],
          ["0 0 0px rgba(255,255,255,0)", "0 0 20px rgba(255,255,255,0.4)"]
        );

        return (
          <motion.span
            key={idx}
            style={{ opacity, textShadow }}
            className="transition-colors duration-200"
          >
            {word}
          </motion.span>
        );
      })}
    </h2>
  );
}
