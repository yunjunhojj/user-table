import { useEffect, useState } from "react";
import { ConfigProvider, Form, Modal } from "antd";
import dayjs from "dayjs";
import { AddMemberModal } from "./components/AddMemberModal";
import { UserTable } from "./components/UserTable";
import { Header } from "./components/Header";
import type { Member, MemberFormValues } from "./types";
import { loadMembers, saveMembers } from "./storage";

const defaultMembers: Member[] = [
  {
    key: "1",
    name: "John Doe",
    address: "서울 강남구",
    memo: "외국인",
    joinedAt: "2024-10-02",
    job: "개발자",
    emailConsent: true,
  },
  {
    key: "2",
    name: "Foo Bar",
    address: "서울 서초구",
    memo: "한국인",
    joinedAt: "2024-10-01",
    job: "PO",
    emailConsent: false,
  },
];

function App() {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [members, setMembers] = useState<Member[]>(() => loadMembers(defaultMembers));
  const [editingMember, setEditingMember] = useState<Member | null>(null);
  const [form] = Form.useForm<MemberFormValues>();

  const values = Form.useWatch([], form);
  const canSubmit = Boolean(values?.name && values?.joinedAt && values?.job);

  useEffect(() => {
    saveMembers(members);
  }, [members]);

  const openAddModal = () => {
    setEditingMember(null);
    setIsAddOpen(true);
    form.setFieldsValue({ job: "개발자", emailConsent: false });
  };

  const openEditModal = (member: Member) => {
    setEditingMember(member);
    setIsAddOpen(true);
    form.setFieldsValue({
      name: member.name,
      address: member.address,
      memo: member.memo,
      joinedAt: dayjs(member.joinedAt),
      job: member.job,
      emailConsent: member.emailConsent,
    });
  };

  const closeAddModal = () => {
    setIsAddOpen(false);
    form.resetFields();
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      if (!values.name || !values.joinedAt || !values.job) {
        throw new Error("필수 값이 빠졌습니다.");
      }
      const nextMember: Member = {
        key: editingMember?.key ?? String(Date.now()),
        name: values.name,
        address: values.address ?? "",
        memo: values.memo ?? "",
        joinedAt: values.joinedAt.format("YYYY-MM-DD"),
        job: values.job,
        emailConsent: Boolean(values.emailConsent),
      };

      if (editingMember) {
        setMembers((prev) =>
          prev.map((member) =>
            member.key === editingMember.key ? nextMember : member
          )
        );
      } else {
        setMembers((prev) => [nextMember, ...prev]);
      }

      setIsAddOpen(false);
      form.resetFields();
      setEditingMember(null);
    } catch {
      // keep open
    }
  };

  const confirmDelete = (member: Member) => {
    Modal.confirm({
      title: "회원 삭제",
      content: `${member.name} 회원을 삭제할까요?`,
      okText: "삭제",
      cancelText: "취소",
      okButtonProps: { danger: true },
      onOk: () => {
        setMembers((prev) => prev.filter((item) => item.key !== member.key));
      },
    });
  };

  return (
    <ConfigProvider
      theme={{
        token: { colorPrimary: "#4A7CFE" },
      }}
    >
      <Header onAdd={openAddModal} />
      <UserTable
        data={members}
        onEdit={openEditModal}
        onDelete={confirmDelete}
      />

      <AddMemberModal
        open={isAddOpen}
        onCancel={closeAddModal}
        onSubmit={handleSubmit}
        canSubmit={canSubmit}
        mode={editingMember ? "edit" : "create"}
        form={form}
      />
    </ConfigProvider>
  );
}

export default App;
