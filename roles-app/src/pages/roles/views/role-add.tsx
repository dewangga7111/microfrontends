import '@/styles/globals.css';
import { createRole } from "@/pages/roles/api/roles-api";
import RolesFormContent from "@/pages/roles/components/roles-form-content";
import { ConfirmationProvider } from "shared_app/ConfirmationContext";

export default function AddRolesPage() {
  return (
    <ConfirmationProvider>
      <RolesFormContent onSave={createRole} />
    </ConfirmationProvider>
  );
}
