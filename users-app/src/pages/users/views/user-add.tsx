import '@/styles/globals.css';
import { createUser } from "@/pages/users/api/users-api";
import UsersFormContent from "@/pages/users/components/users-form-content";
import { ConfirmationProvider } from "host_app/ConfirmationContext";

export default function AddUsersPage() {
  return (
    <ConfirmationProvider>
      <UsersFormContent onSave={createUser} />
    </ConfirmationProvider>
  );
}
