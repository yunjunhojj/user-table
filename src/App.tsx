import { useState } from "react";
import {
  ConfigProvider,
  Button,
  Modal,
  Form,
  Input,
  Select,
  DatePicker,
  Checkbox,
} from "antd";
import type { Dayjs } from "dayjs";
import { UserTable } from "./components/UserTable";
import { Header } from "./components/Header";
import CloseIcon from "./assets/close.svg";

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

      <Modal
        className="bc-modal"
        title="회원 추가"
        open={isAddOpen}
        onCancel={closeAddModal}
        footer={
          <div className="flex gap-2 justify-end">
            <Button className="bc-btn" onClick={closeAddModal}>
              취소
            </Button>
            <Button type="primary" onClick={handleAdd} disabled={!canSubmit}>
              추가
            </Button>
          </div>
        }
        width={520}
        centered
        closeIcon={
          <span className="bc-modal-close">
            <img src={CloseIcon} />
          </span>
        }
      >
        <Form form={form} layout="vertical" requiredMark className="bc-form">
          <Form.Item
            name="name"
            label="이름"
            rules={[
              { required: true, message: "이름은 필수값입니다." },
              { max: 20, message: "글자수 20을 초과할 수 없습니다." },
            ]}
          >
            <Input placeholder="" />
          </Form.Item>

          <Form.Item
            name="address"
            label="주소"
            rules={[{ max: 20, message: "글자수 20을 초과할 수 없습니다." }]}
          >
            <Input placeholder="" />
          </Form.Item>

          <Form.Item name="memo" label="메모" rules={[{ max: 50 }]}>
            <Input.TextArea placeholder="" />
          </Form.Item>

          <Form.Item
            name="joinedAt"
            label="가입일"
            rules={[{ required: true, message: "가입일을 선택해 주세요." }]}
          >
            <DatePicker placeholder="Select date" />
          </Form.Item>

          <Form.Item name="job" label="직업">
            <Select
              defaultValue="개발자"
              options={[
                { value: "개발자", label: "개발자" },
                { value: "PO", label: "PO" },
              ]}
            />
          </Form.Item>

          <Form.Item
            name="emailConsent"
            valuePropName="checked"
            label="이메일 수신 동의"
            className="bc-checkbox-item"
          >
            <Checkbox />
          </Form.Item>
        </Form>
      </Modal>
    </ConfigProvider>
  );
}

export default App;
