import '@/styles/globals.css';
import { useParams } from "react-router-dom";
import { updateUser } from "@/pages/users/api/users-api";
import UsersFormContent from "@/pages/users/components/users-form-content";

export default function EditUsersPage() {
  const { id } = useParams<{ id: string }>();
  const userId = Number(id);

  return (
      <UsersFormContent
        id={userId}
        onSave={(data) => updateUser(userId, data)}
      />
  );
}
