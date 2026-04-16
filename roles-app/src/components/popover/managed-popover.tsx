import { useEffect, useState } from "react";
import { Popover, PopoverTrigger, PopoverContent, PopoverProps } from "@heroui/react";
import { Dropdown } from "../dropdown";

interface ManagedPopoverProps extends Omit<PopoverProps, "isOpen" | "onOpenChange" | "children"> {
  trigger: React.ReactNode;
  children: React.ReactNode;
}

export const ManagedPopover = ({ trigger, children, ...props }: ManagedPopoverProps) => {
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  useEffect(() => {
    const handleCloseAll = () => setIsPopoverOpen(false);
    window.addEventListener("close-all-popovers", handleCloseAll);
    return () => window.removeEventListener("close-all-popovers", handleCloseAll);
  }, []);
  useEffect(() => {
    console.log(isPopoverOpen);
  }, [isPopoverOpen]);

  return (
    <Dropdown
      isOpen={isPopoverOpen}
      onClose={() => setIsPopoverOpen(false)}
      className="absolute right-0 mt-[17px] flex w-[260px] flex-col rounded-2xl border border-gray-200 bg-white p-3 shadow-theme-lg dark:border-gray-800 dark:bg-gray-dark"
    >
      {children}</Dropdown>
  )

  return (
    <Popover
      placement="bottom"
      {...props}
      isOpen={isPopoverOpen}
      onOpenChange={setIsPopoverOpen}
    >
      <PopoverTrigger onPress={() => setIsPopoverOpen((v) => !v)}>{trigger}</PopoverTrigger>
      <PopoverContent>{children}</PopoverContent>
    </Popover>
  );
};
