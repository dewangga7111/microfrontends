import { Button, getKeyValue, Listbox, ListboxItem } from "@heroui/react";
import { EllipsisVertical, Trash2, Pencil, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";

import constants from "@/utils/constants";
import { RenderCellProps } from "@/types/table";
import { ManagedPopover } from "shared_app/ManagedPopover";
import { showSuccessToast } from "@/utils/common";

interface Props extends RenderCellProps {
  onDelete?: () => void;
}

export default function RolesRenderCell({ item, columnKey, onDelete }: Props) {
  const key = String(columnKey);
  const cellValue = getKeyValue(item, key);
  const navigate = useNavigate();

  switch (key) {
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
          <Listbox aria-label="Role actions" variant="flat">
            <ListboxItem
              key="permission"
              startContent={<Lock size={13} />}
              // onPress={() => navigate(`${constants.path.ROLES}/permission/${item.id}`)}
              onPress={() => showSuccessToast("Permission")}
            >
              Permission
            </ListboxItem>
            <ListboxItem
              key="edit"
              startContent={<Pencil size={13} />}
              onPress={() => navigate(`${constants.path.ROLES}/edit/${item.id}`)}
            >
              Edit
            </ListboxItem>
            <ListboxItem
              key="delete"
              className="text-danger"
              color="danger"
              startContent={<Trash2 size={13} />}
              onPress={() => onDelete?.()}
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
