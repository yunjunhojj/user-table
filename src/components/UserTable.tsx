import { Table, Checkbox, Button, Dropdown } from "antd";
import { MoreOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";

type Member = {
  key: string;
  name: string;
  address: string;
  memo: string;
  joinedAt: string;
  job: "개발자" | "PO" | "디자이너";
  emailConsent: boolean;
};

const data: Member[] = [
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

const columns: ColumnsType<Member> = [
  {
    title: "이름",
    dataIndex: "name",
    filters: [
      { text: "John Doe", value: "John Doe" },
      { text: "Foo Bar", value: "Foo Bar" },
    ],
    onFilter: (value, record) => record.name === value,
  },
  {
    title: "주소",
    dataIndex: "address",
    filters: [
      { text: "서울 강남구", value: "서울 강남구" },
      { text: "서울 서초구", value: "서울 서초구" },
    ],
    onFilter: (value, record) => record.address === value,
  },
  {
    title: "메모",
    dataIndex: "memo",
    filters: [
      { text: "외국인", value: "외국인" },
      { text: "한국인", value: "한국인" },
    ],
    onFilter: (value, record) => record.memo === value,
  },
  {
    title: "가입일",
    dataIndex: "joinedAt",
    filters: [
      { text: "2024-10-02", value: "2024-10-02" },
      { text: "2024-10-01", value: "2024-10-01" },
    ],
    onFilter: (value, record) => record.joinedAt === value,
  },
  {
    title: "직업",
    dataIndex: "job",
    filters: [
      { text: "개발자", value: "개발자" },
      { text: "PO", value: "PO" },
    ],
    onFilter: (value, record) => record.job === value,
  },
  {
    title: "이메일 수신 동의",
    dataIndex: "emailConsent",
    filters: [
      { text: "선택됨", value: true },
      { text: "선택 안함", value: false },
    ],
    onFilter: (value, record) => record.emailConsent === value,
    render: (v: boolean) => <Checkbox checked={v} />,
  },
  {
    title: "",
    dataIndex: "actions",
    key: "actions",
    width: 48,
    render: () => (
      <Dropdown
        trigger={["click"]}
        menu={{
          items: [
            { key: "edit", label: "수정" },
            { type: "divider" },
            { key: "delete", label: "삭제", danger: true },
          ],
        }}
      >
        <Button type="text" icon={<MoreOutlined />} aria-label="더보기" />
      </Dropdown>
    ),
  },
];

export function UserTable() {
  return (
    <Table<Member>
      className="bc-table"
      columns={columns}
      dataSource={data}
      pagination={false}
      size="middle"
      rowSelection={{
        columnWidth: 32,
      }}
    />
  );
}
