import { ConfigProvider, Button } from "antd";
import PlusIcon from "./assets/plus.svg";

function App() {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#4A7CFE",
        },
      }}
    >
      <Header />
    </ConfigProvider>
  );
}

function Header() {
  return (
    <header className="px-4 py-3 flex items-center justify-between">
      <span className="font-semibold">회원 목록</span>
      <Button type="primary" icon={<img src={PlusIcon} />} size="middle">
        추가
      </Button>
    </header>
  );
}

export default App;
