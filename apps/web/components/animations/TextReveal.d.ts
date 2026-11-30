import type { ElementType } from "react";
import "./TextReveal.css";
type TextRevealProps = {
    /** The text to reveal. In "lines" mode, use "\n" to separate lines. */
    text: string;
    /** Element to render, e.g. "h1", "h2", "p" */
    as?: ElementType;
    /** Reveal word by word, or line by line */
    mode?: "words" | "lines";
    /** Delay between each word/line in ms */
    stagger?: number;
    /** Duration of each word/line animation in ms */
    duration?: number;
    /** Delay before the whole animation starts in ms */
    delay?: number;
    /** Only animate the first time it enters the viewport */
    once?: boolean;
    className?: string;
};
export default function TextReveal({ text, as: Tag, mode, stagger, duration, delay, once, className, }: TextRevealProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=TextReveal.d.ts.map