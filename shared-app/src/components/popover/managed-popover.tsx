import { useEffect, useState } from "react";
import { Popover, PopoverTrigger, PopoverContent, PopoverProps, Button } from "@heroui/react";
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
    console.log(isPopoverOpen, "buka");
  }, [isPopoverOpen]);

  // return (
  //   <div>

  //     <Button variant="light" size="sm" isIconOnly onClick={() => setIsPopoverOpen((v) => !v)}>
  //       buka
  //     </Button>
  //     <Dropdown
  //       isOpen={isPopoverOpen}
  //       onClose={() => setIsPopoverOpen(false)}
  //     >
  //       {children}</Dropdown>
  //   </div>
  // )

  return (
    <Popover
      disableAnimation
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
