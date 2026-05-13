export type UserModel = {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: string;
  city: string;
  createdAt: string;
};

export type GetUserListDto<T> = {
  first: number;
  prev: number | null;
  next: number | null;
  last: number;
  pages: number;
  items: number;
  data: T[];
};

export type GetUserListPayload = {
  page: number;
  limit: number;
  search?: string;
};
