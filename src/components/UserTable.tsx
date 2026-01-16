import { Table, Checkbox, Button, Dropdown } from "antd";
import { MoreOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import type { Member } from "../types";

type UserTableProps = {
  data: Member[];
  onEdit: (member: Member) => void;
  onDelete: (member: Member) => void;
};

const toFilters = (values: Array<string | boolean>) =>
  values.map((value) => ({ text: String(value), value }));

const uniqueValues = <T, K extends keyof T>(rows: T[], key: K) => {
  const set = new Set<T[K]>();
  rows.forEach((row) => {
    const value = row[key];
    if (value !== undefined && value !== null && value !== "") {
      set.add(value);
    }
  });
  return Array.from(set);
};

export function UserTable({ data, onEdit, onDelete }: UserTableProps) {
  const columns: ColumnsType<Member> = [
    {
      title: "이름",
      dataIndex: "name",
      filters: toFilters(uniqueValues(data, "name") as string[]),
      onFilter: (value, record) => record.name === value,
    },
    {
      title: "주소",
      dataIndex: "address",
      filters: toFilters(uniqueValues(data, "address") as string[]),
      onFilter: (value, record) => record.address === value,
    },
    {
      title: "메모",
      dataIndex: "memo",
      filters: toFilters(uniqueValues(data, "memo") as string[]),
      onFilter: (value, record) => record.memo === value,
    },
    {
      title: "가입일",
      dataIndex: "joinedAt",
      filters: toFilters(uniqueValues(data, "joinedAt") as string[]),
      onFilter: (value, record) => record.joinedAt === value,
    },
    {
      title: "직업",
      dataIndex: "job",
      filters: toFilters(uniqueValues(data, "job") as string[]),
      onFilter: (value, record) => record.job === value,
    },
    {
      title: "이메일 수신 동의",
      dataIndex: "emailConsent",
      filters: [
        { text: "동의", value: true },
        { text: "미동의", value: false },
      ],
      onFilter: (value, record) => record.emailConsent === value,
      render: (v: boolean) => <Checkbox checked={v} />,
    },
    {
      title: "",
      dataIndex: "actions",
      key: "actions",
      width: 48,
      render: (_, record) => (
        <Dropdown
          trigger={["click"]}
          menu={{
            items: [
              { key: "edit", label: "수정" },
              { type: "divider" },
              { key: "delete", label: "삭제", danger: true },
            ],
            onClick: ({ key }) => {
              if (key === "edit") {
                onEdit(record);
                return;
              }
              onDelete(record);
            },
          }}
        >
          <Button type="text" icon={<MoreOutlined />} aria-label="더보기" />
        </Dropdown>
      ),
    },
  ];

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
