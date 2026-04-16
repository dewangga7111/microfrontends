import { addToast } from "@heroui/react";

export const showSuccessToast = (msg: string) => {
  addToast({
    title: "Success",
    description: msg,
    color: 'success',
    timeout: 3000,
  });
};

export const showErrorToast = (msg: string) => {
  addToast({
    title: "Error",
    description: msg,
    color: 'danger',
    timeout: 3000,
  });
};
