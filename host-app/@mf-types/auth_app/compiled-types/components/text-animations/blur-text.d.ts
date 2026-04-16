import { FC, ReactNode } from "react";
interface BlurTextProps {
    text?: string;
    children?: ReactNode;
    className?: string;
    delay?: number;
    duration?: number;
    stagger?: number;
    direction?: "top" | "bottom" | "left" | "right";
    splitBy?: "characters" | "words" | "none";
}
export declare const BlurText: FC<BlurTextProps>;
export default BlurText;
