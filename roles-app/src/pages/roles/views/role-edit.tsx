import '@/styles/globals.css';
import { useParams } from "react-router-dom";
import { updateRole } from "@/pages/roles/api/roles-api";
import RolesFormContent from "@/pages/roles/components/roles-form-content";
import { ConfirmationProvider } from "@/contexts/confirmation-context";

export default function EditRolesPage() {
  const { id } = useParams<{ id: string }>();
  const roleId = Number(id);

  return (
    <ConfirmationProvider>
      <RolesFormContent
        id={roleId}
        onSave={(data) => updateRole(roleId, data)}
      />
    </ConfirmationProvider>
  );
}
