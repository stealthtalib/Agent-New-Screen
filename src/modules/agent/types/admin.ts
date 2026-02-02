export interface IAdmin {
  adminId: string;
  fullName: string;
  email: string;
  password: string;
  status: "active" | "inactive";
  createdAt?: Date;
  updatedAt?: Date;
}
