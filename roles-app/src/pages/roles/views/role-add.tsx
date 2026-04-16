import '@/styles/globals.css';
import { createRole } from "@/pages/roles/api/roles-api";
import RolesFormContent from "@/pages/roles/components/roles-form-content";
import { ConfirmationProvider } from "@/contexts/confirmation-context";

export default function AddRolesPage() {
  return (
    <ConfirmationProvider>
      <RolesFormContent onSave={createRole} />
    </ConfirmationProvider>
  );
}
