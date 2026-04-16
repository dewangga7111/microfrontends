import { FC, ReactNode } from "react";
interface SplitTextProps {
    text?: string;
    children?: ReactNode;
    className?: string;
    delay?: number;
    duration?: number;
    y?: number;
    stagger?: number;
    ease?: string;
    splitBy?: "characters" | "words";
}
export declare const SplitText: FC<SplitTextProps>;
export default SplitText;
