import { useEffect, useState } from "react";
import { Button, Card, CardBody, Form } from "@heroui/react";
import { Save } from "lucide-react";
import { useNavigate } from "react-router-dom";

import AppTextInput from "@/components/forms/app-text-input";
import AppTextarea from "@/components/forms/app-textarea";
import { showErrorToast, showSuccessToast } from "@/utils/common";
import { useConfirmation } from "@/contexts/confirmation-context";
import { getUserById } from "@/pages/users/api/users-api";
import { actionButtons, button, form, inputContainer } from "@/components/primitives";
import constants from "@/utils/constants";
import { User } from "@/types/users";

interface UsersFormContentProps {
  id?: number;
  onSave: (data: any) => Promise<any>;
  successMessage?: string;
}

export default function UsersFormContent({
  id,
  onSave,
  successMessage = constants.toast.SUCCESS_SAVE,
}: UsersFormContentProps) {
  const navigate = useNavigate();
  const { confirm } = useConfirmation();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(!!id);
  const [defaultValues, setDefaultValues] = useState<Partial<User>>();

  useEffect(() => {
    if (!id) return;
    getUserById(id)
      .then((res) => setDefaultValues(res.data))
      .catch((error: any) => showErrorToast(error.response?.data?.message || error.message))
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
      navigate(constants.path.USERS);
    } catch (error: any) {
      showErrorToast(error.response?.data?.message || error.message);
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
                <AppTextInput isRequired name="firstName" label="First Name" defaultValue={defaultValues?.name} />
                <AppTextInput isRequired name="lastName" label="Last Name" />
                <AppTextInput name="email" label="Email" type="email" defaultValue={defaultValues?.email} />
                <AppTextInput name="phone" label="Phone" type="number" defaultValue={defaultValues?.phone} />
                <AppTextarea name="address" label="Address" defaultValue={defaultValues?.address} />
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
