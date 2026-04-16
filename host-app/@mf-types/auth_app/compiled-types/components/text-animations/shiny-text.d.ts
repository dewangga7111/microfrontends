import { FC, ReactNode } from "react";
interface ShinyTextProps {
    text?: string;
    children?: ReactNode;
    disabled?: boolean;
    speed?: number;
    className?: string;
}
export declare const ShinyText: FC<ShinyTextProps>;
export default ShinyText;
