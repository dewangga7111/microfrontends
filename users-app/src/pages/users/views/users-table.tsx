import '@/styles/globals.css';
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import Datatable from "@/components/data-table/datatable";
import Filter from "@/components/filters/filter";
import constants from "@/utils/constants";
import { TableColumnType, TableRowType } from "@/types/table";
import { FilterField } from "@/types/filter";
import { getUsers } from "@/pages/users/api/users-api";
import { User } from "@/types/users";
import RenderCell from "../components/users-render-cell";

export default function UsersPage() {
  const navigate = useNavigate();
  const [data, setData] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [totalRows, setTotalRows] = useState(0);
  const [params, setParams] = useState<Record<string, any>>({});
  const limit = 10;

  const loadUsers = async (filter: Record<string, any> = {}, p = 1) => {
    setLoading(true);
    try {
      const response = await getUsers(filter, p, limit);
      setData(response.data?.users ?? []);
      setTotalRows(response.data?.total ?? 0);
      setTotalPage(Math.ceil((response.data?.total ?? 0) / limit));
      setPage(p);
    } finally {
      setLoading(false);
    }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { loadUsers(); }, []);

  const fields: FilterField[] = [
    { type: "input", key: "name", label: "Name" },
    {
      type: "autocomplete",
      key: "role",
      label: "Role",
      placeholder: "Select role",
      options: data.map((u) => ({ label: u.name, value: u.name })),
    },
    { type: "datepicker", key: "joinedAt", label: "Joined Date" },
    { type: "daterange", key: "activeRange", label: "Active Range" },
  ];

  const columns: TableColumnType[] = [
    { key: "action", label: "Action", width: 50, align: "center" },
    { key: "firstName", label: "Name", width: 200 },
    { key: "username", label: "Username" },
    { key: "email", label: "Email" },
    { key: "phone", label: "Phone" },
  ];

  const renderCell = (item: TableRowType, columnKey: React.Key) => (
    <RenderCell item={item} columnKey={columnKey} onDelete={() => loadUsers(params, page)} />
  );

  return (
    <div>
      <Filter
        fields={fields}
        onFilter={(data: any) => { setParams(data); loadUsers(data, 1); }}
        onClear={() => { setParams({}); loadUsers({}, 1); }}
      />
      <Datatable
        columns={columns}
        rows={data}
        renderCell={renderCell}
        loading={loading}
        page={page}
        totalPage={totalPage}
        totalRows={totalRows}
        onPageChange={(p: number) => loadUsers(params, p)}
        doAdd={() => navigate(`${constants.path.USERS}/add`)}
      />
    </div>
  );
}