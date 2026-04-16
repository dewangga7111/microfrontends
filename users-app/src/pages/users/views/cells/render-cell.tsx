import { Button, getKeyValue, Listbox, ListboxItem } from "@heroui/react";
import { EllipsisVertical, Trash2, Pencil } from "lucide-react";
import { useNavigate } from "react-router-dom";

import constants from "@/utils/constants";
import { RenderCellProps } from "@/types/table";
import { formatEllipsis, showSuccessToast } from "@/utils/common";
import { useConfirmation } from "@/contexts/confirmation-context";
import { ManagedPopover } from "@/components/popover/managed-popover";
import { deleteUser } from "@/pages/users/api/users-api";

interface Props extends RenderCellProps {
  onDelete?: () => void;
}

export default function UsersRenderCell({ item, columnKey, onDelete }: Props) {
  const key = String(columnKey);
  const cellValue = getKeyValue(item, key);
  const navigate = useNavigate();
  const { confirm } = useConfirmation();

  const handleDelete = () => {
    confirm({
      message: constants.confirmation.DELETE,
      onConfirm: async () => {
        await deleteUser(item.id);
        showSuccessToast(constants.toast.SUCCESS_DELETE);
        onDelete?.();
      },
    });
  };

  switch (key) {
    case "email":
      return <div>{formatEllipsis(cellValue, 20)}</div>;

    case "action":
      return (
        <ManagedPopover
          placement="right"
          trigger={
            <Button variant="light" size="sm" isIconOnly>
              <EllipsisVertical size={18} />
            </Button>
          }
        >
          <Listbox aria-label="User actions" variant="flat">
            <ListboxItem
              key="edit"
              startContent={<Pencil size={13} />}
              onPress={() => navigate(`${constants.path.USERS}/edit/${item.id}`)}
            >
              Edit
            </ListboxItem>
            <ListboxItem
              key="delete"
              className="text-danger"
              color="danger"
              startContent={<Trash2 size={13} />}
              onPress={handleDelete}
            >
              Delete
            </ListboxItem>
          </Listbox>
        </ManagedPopover>
      );

    default:
      return cellValue;
  }
}
