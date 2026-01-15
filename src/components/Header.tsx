import { Button } from "antd";
import PlusIcon from "../assets/plus.svg";

type HeaderProps = {
  onAdd: () => void;
};

export function Header({ onAdd }: HeaderProps) {
  return (
    <header className="px-4 py-3 flex items-center justify-between">
      <span className="font-semibold">회원 목록</span>
      <Button
        className="add-button"
        type="primary"
        icon={<img src={PlusIcon} />}
        size="middle"
        onClick={onAdd}
      >
        추가
      </Button>
    </header>
  );
}
