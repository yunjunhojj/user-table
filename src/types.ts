import type { Dayjs } from "dayjs";

export type Member = {
  key: string;
  name: string;
  address: string;
  memo: string;
  joinedAt: string;
  job: "개발자" | "PO";
  emailConsent: boolean;
};

export type MemberFormValues = {
  name: string;
  address?: string;
  memo?: string;
  joinedAt: Dayjs;
  job?: Member["job"];
  emailConsent?: boolean;
};
