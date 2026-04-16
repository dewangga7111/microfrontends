import '@/styles/globals.css';
import { useState, useEffect, Suspense } from "react";
import { useNavigate } from "react-router-dom";

import Datatable from "shared_app/Datatable";
import Filter from "@/components/filters/filter";
import constants from "@/utils/constants";
import { TableColumnType, TableRowType } from "shared_app/types/table";
import { FilterField } from "@/types/filter";
import { getRoles, deleteRole } from "@/pages/roles/api/roles-api";
import { Role } from "@/types/roles";
import { ConfirmationProvider, useConfirmation } from "shared_app/ConfirmationContext";
import { showSuccessToast } from "@/utils/common";
import RenderCell from "./../components/roles-render-cell";
import ErrorBoundary from '@/components/error-boundary';

function RolesPageContent() {
  const navigate = useNavigate();
  const { confirm } = useConfirmation();
  const [data, setData] = useState<Role[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [totalRows, setTotalRows] = useState(0);
  const [params, setParams] = useState<Record<string, any>>({});
  const limit = 10;

  const loadRoles = async (filter: Record<string, any> = {}, p = 1) => {
    setLoading(true);
    try {
      const response = await getRoles(filter, p, limit);
      setData(response.data);
      setTotalRows(response.total);
      setTotalPage(Math.ceil(response.total / limit));
      setPage(p);
    } finally {
      setLoading(false);
    }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { loadRoles(); }, []);

  const handleDelete = (item: TableRowType) => {
    confirm({
      message: constants.confirmation.DELETE,
      onConfirm: async () => {
        await deleteRole(item.id);
        showSuccessToast(constants.toast.SUCCESS_DELETE);
        loadRoles(params, page);
      },
    });
  };

  const fields: FilterField[] = [
    { type: "input", key: "role_name", label: "Name" },
  ];

  const columns: TableColumnType[] = [
    { key: "action", label: "Action", width: 50, align: "center" },
    { key: "role_name", label: "Name", width: 200 },
    { key: "description", label: "Description" },
  ];

  const renderCell = (item: TableRowType, columnKey: React.Key) => (
    <RenderCell item={item} columnKey={columnKey} onDelete={() => handleDelete(item)} />
  );

  return (
    <div>
      <Filter
        fields={fields}
        onFilter={(data: any) => { setParams(data); loadRoles(data, 1); }}
        onClear={() => { setParams({}); loadRoles({}, 1); }}
      />

      <ErrorBoundary componentName="Datatable">
        <Suspense fallback={
          <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        }>
          <Datatable
            columns={columns}
            rows={data}
            renderCell={renderCell}
            loading={loading}
            page={page}
            totalPage={totalPage}
            totalRows={totalRows}
            onPageChange={(p: number) => loadRoles(params, p)}
            doAdd={() => navigate(`${constants.path.ROLES}/add`)}
          />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}

export default function RolesPage() {
  return (
    <ConfirmationProvider>
      <RolesPageContent />
    </ConfirmationProvider>
  );
}
