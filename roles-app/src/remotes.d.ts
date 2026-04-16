declare module "host_app/ConfirmationContext" {
  export const ConfirmationProvider: React.ComponentType<{ children: React.ReactNode }>;
  export const useConfirmation: () => {
    confirm: (params: {
      message: string;
      onConfirm: () => void;
      header?: string;
      cancelText?: string;
      confirmText?: string;
    }) => void;
  };
}

declare module "shared_app/ManagedPopover" {
  export const ManagedPopover: React.ComponentType<{ children: React.ReactNode, trigger: React.ReactNode, placement: string }>;
}
