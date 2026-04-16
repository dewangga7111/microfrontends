import { useEffect, useState } from "react";
import { Button, Card, CardBody, Form } from "@heroui/react";
import { Save } from "lucide-react";
import { useNavigate } from "react-router-dom";

import AppTextInput from "@/components/forms/app-text-input";
import AppTextarea from "@/components/forms/app-textarea";
import { showErrorToast, showSuccessToast } from "@/utils/common";
import { useConfirmation } from "@/contexts/confirmation-context";
import { actionButtons, button, form, inputContainer } from "@/components/primitives";
import constants from "@/utils/constants";
import { getRoleById } from "@/pages/roles/api/roles-api";
import { Role } from "@/types/roles";

interface RolesFormContentProps {
  id?: number;
  onSave: (data: any) => Promise<void>;
  successMessage?: string;
}

export default function RolesFormContent({
  id,
  onSave,
  successMessage = constants.toast.SUCCESS_SAVE,
}: RolesFormContentProps) {
  const navigate = useNavigate();
  const { confirm } = useConfirmation();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(!!id);
  const [defaultValues, setDefaultValues] = useState<Partial<Role>>();

  useEffect(() => {
    if (!id) return;
    getRoleById(id)
      .then(setDefaultValues)
      .catch((error: any) => showErrorToast(error.message))
      .finally(() => setFetching(false));
  }, [id]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    confirm({
      message: constants.confirmation.SAVE,
      onConfirm: () => doSave(data),
    });
  };

  const doSave = async (data: any) => {
    setLoading(true);
    try {
      await onSave(data);
      showSuccessToast(successMessage);
      navigate(constants.path.ROLES);
    } catch (error: any) {
      showErrorToast(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return null;

  return (
    <div>
      <Card className="px-1">
        <CardBody>
          <Form onSubmit={handleSubmit}>
            <div className={form()}>
              <div className={inputContainer()}>
                <AppTextInput isRequired name="role_name" label="Name" defaultValue={defaultValues?.role_name} />
                <AppTextarea isRequired name="description" label="Description" defaultValue={defaultValues?.description} />
              </div>
              <div className={actionButtons()}>
                <Button type="button" color="primary" variant="flat" className={button()} onPress={() => navigate(-1)}>
                  Back
                </Button>
                <Button type="submit" color="primary" className={button()} isLoading={loading} startContent={!loading && <Save size={15} />}>
                  Save
                </Button>
              </div>
            </div>
          </Form>
        </CardBody>
      </Card>
    </div>
  );
}
