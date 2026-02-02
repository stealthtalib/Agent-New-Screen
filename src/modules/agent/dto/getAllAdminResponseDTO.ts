export interface IGetAllAdminResponseDTO {
  adminId: string;
  fullName: string;
  email: string;
  password: string;
  permissions: string[];
  status: "active" | "inactive";
  createdAt?: Date;
  updatedAt?: Date;
}
