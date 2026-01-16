import type { FormInstance } from "antd";
import { Modal, Button, Form, Input, Select, DatePicker, Checkbox } from "antd";
import CloseIcon from "../assets/close.svg";
import type { MemberFormValues } from "../types";

type AddMemberModalProps = {
  open: boolean;
  onCancel: () => void;
  onSubmit: () => void;
  canSubmit: boolean;
  mode: "create" | "edit";
  form: FormInstance<MemberFormValues>;
};

export function AddMemberModal({
  open,
  onCancel,
  onSubmit,
  canSubmit,
  mode,
  form,
}: AddMemberModalProps) {
  return (
    <Modal
      className="bc-modal"
      title={mode === "edit" ? "회원 수정" : "회원 추가"}
      open={open}
      onCancel={onCancel}
      footer={
        <div className="flex gap-2 justify-end">
          <Button className="bc-btn" onClick={onCancel}>
            취소
          </Button>
          <Button type="primary" onClick={onSubmit} disabled={!canSubmit}>
            {mode === "edit" ? "수정" : "추가"}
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

        <Form.Item
          name="job"
          label="직업"
          rules={[{ required: true, message: "직업을 선택해 주세요." }]}
        >
          <Select
            options={[
              { value: "개발자", label: "개발자" },
              { value: "PO", label: "PO" },
              { value: "디자이너", label: "디자이너" },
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
  );
}
