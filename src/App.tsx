import { useState } from "react";
import { ConfigProvider, Form } from "antd";
import type { Dayjs } from "dayjs";
import { AddMemberModal } from "./components/AddMemberModal";
import { UserTable } from "./components/UserTable";
import { Header } from "./components/Header";

type FormValues = {
  name?: string;
  address?: string;
  memo?: string;
  joinedAt?: Dayjs;
  job?: "개발자" | "PO" | "디자이너";
  emailConsent?: boolean;
};

function App() {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [form] = Form.useForm<FormValues>();

  const values = Form.useWatch([], form);
  const canSubmit = Boolean(values?.name && values?.joinedAt && values?.job);

  const openAddModal = () => setIsAddOpen(true);
  const closeAddModal = () => {
    setIsAddOpen(false);
    form.resetFields();
  };

  const handleAdd = async () => {
    try {
      await form.validateFields();
      // TODO: 실제 추가 로직
      setIsAddOpen(false);
      form.resetFields();
    } catch {
      // keep open
    }
  };

  return (
    <ConfigProvider
      theme={{
        token: { colorPrimary: "#4A7CFE" },
      }}
    >
      <Header onAdd={openAddModal} />
      <UserTable />

      <AddMemberModal
        open={isAddOpen}
        onCancel={closeAddModal}
        onAdd={handleAdd}
        canSubmit={canSubmit}
        form={form}
      />
    </ConfigProvider>
  );
}

export default App;
