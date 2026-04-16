declare module "shared_app/ConfirmationContext" {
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
