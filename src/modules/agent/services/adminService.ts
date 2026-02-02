import axios, { type AxiosResponse } from "axios";
import { BaseAPI } from "@/shared/services/basiAPI";
import type { APIResponse } from "../../../shared/services/APIResponse";
import { left, right, Either } from "../../../shared/core/either";
import { Result } from "../../../shared/core/result";
import { AuthService } from "./authServices";
import type { LoginFormType } from "../components/LoginForm";
import type { IAdmin } from "../types/admin";
import type { IModule } from "../types/module";
import type { PaginatedResponse } from "@/shared/core/PaginatedResponse";
import type { IGetAllAdminResponseDTO } from "../dto/getAllAdminResponseDTO";
// import type { ChangePasswordFormValues } from "../components/ChangePassword";

export interface IAdminService {
  login(rawData: LoginFormType): Promise<APIResponse<void>>;
  getCurrentAdminProfile(): Promise<APIResponse<IAdmin>>;
  logout(): Promise<APIResponse<void>>;
  getCurrentAdminModules(): Promise<APIResponse<IModule[]>>;
}

export class AdminService extends BaseAPI implements IAdminService {
  constructor(authService: AuthService) {
    super(authService);
  }

  // public async changePassword(
  //   data: ChangePasswordFormValues
  // ): Promise<APIResponse<void>> {
  //   try {
  //     (await this.post("/admin/change_password", data)) as AxiosResponse;

  //     return right(Result.ok<void>());
  //   } catch (error) {
  //     const errMessage =
  //       axios.isAxiosError(error) && error.response
  //         ? error.response.data.message
  //         : "Connection failed";
  //     return left(errMessage);
  //   }
  // }

  public async resetPassword(values: {
    link: string;
    email: string;
    newPassword: string;
    confirmPassword: string;
  }): Promise<APIResponse<void>> {
    try {
      (await this.post("/admin/reset-password", values)) as AxiosResponse;

      return right(Result.ok<void>());
    } catch (error) {
      const errMessage =
        axios.isAxiosError(error) && error.response
          ? error.response.data.message
          : "Connection failed";
      return left(errMessage);
    }
  }

  public async getForgotPasswordInfo(
    token: string
  ): Promise<APIResponse<{ email: string; link: string }>> {
    try {
      const response = (await this.get(
        `/admin/get-forgot-password-info?link=${token}`
      )) as AxiosResponse;

      return right(Result.ok<{ email: string; link: string }>(response.data));
    } catch (error) {
      const errMessage =
        axios.isAxiosError(error) && error.response
          ? error.response.data.message
          : "Connection failed";
      return left(errMessage);
    }
  }

  public async forgotPasswordRequest(values: {
    email: string;
  }): Promise<APIResponse<void>> {
    try {
      (await this.post("/admin/forgot-password", values)) as AxiosResponse;

      return right(Result.ok<void>());
    } catch (error) {
      const errMessage =
        axios.isAxiosError(error) && error.response
          ? error.response.data.message
          : "Connection failed";
      return left(errMessage);
    }
  }

  public async editAdmin(values: {
    adminId: string;
    fullName: string;
    status: "active" | "inactive";
    permissions: [string, ...string[]];
  }): Promise<APIResponse<void>> {
    try {
      (await this.put("/admin/edit-admin", values)) as AxiosResponse;
      return right(Result.ok<void>());
    } catch (error) {
      const errMessage =
        axios.isAxiosError(error) && error.response
          ? error.response.data.message
          : "Connection failed";
      return left(errMessage);
    }
  }

  public async getAdminByAdminId(
    adminId: string
  ): Promise<APIResponse<IGetAllAdminResponseDTO>> {
    try {
      const response = (await this.get(`/admin/${adminId}`)) as AxiosResponse;

      return right(Result.ok<IGetAllAdminResponseDTO>(response.data));
    } catch (error) {
      const errMessage =
        axios.isAxiosError(error) && error.response
          ? error.response.data.message
          : "Connection failed";
      return left(errMessage);
    }
  }

  public async getAllModules(): Promise<APIResponse<IModule[]>> {
    try {
      const response = (await this.get(`/admin/modules/all`)) as AxiosResponse;

      return right(Result.ok<IModule[]>(response.data));
    } catch (error) {
      const errMessage =
        axios.isAxiosError(error) && error.response
          ? error.response.data.message
          : "Connection failed";
      return left(errMessage);
    }
  }

  public async getAllAdmins(
    filters: Record<string, string | boolean | null>
  ): Promise<APIResponse<PaginatedResponse<IGetAllAdminResponseDTO>>> {
    try {
      const response = (await this.get(`/admin`, filters)) as AxiosResponse;

      return right(
        Result.ok<PaginatedResponse<IGetAllAdminResponseDTO>>(response.data)
      );
    } catch (error) {
      const errMessage =
        axios.isAxiosError(error) && error.response
          ? error.response.data.message
          : "Connection failed";
      return left(errMessage);
    }
  }

  public async createAdmin(data: {
    email: string;
    fullName: string;
    status: "active" | "inactive";
  }): Promise<APIResponse<void>> {
    try {
      (await this.post("/admin/create-admin", data)) as AxiosResponse;
      return right(Result.ok<void>());
    } catch (error) {
      const errMessage =
        axios.isAxiosError(error) && error.response
          ? error.response.data.message
          : "Connection failed";
      return left(errMessage);
    }
  }

  public async getCurrentAdminModules(): Promise<APIResponse<IModule[]>> {
    try {
      const response = (await this.get(`/admin/modules`)) as AxiosResponse;

      return right(Result.ok<IModule[]>(response.data));
    } catch (error) {
      const errMessage =
        axios.isAxiosError(error) && error.response
          ? error.response.data.message
          : "Connection failed";
      return left(errMessage);
    }
  }

  public async logout(): Promise<APIResponse<void>> {
    try {
      (await this.get(`/admin/logout`)) as AxiosResponse;

      return right(Result.ok<void>());
    } catch (error) {
      const errMessage =
        axios.isAxiosError(error) && error.response
          ? error.response.data.message
          : "Connection failed";
      return left(errMessage);
    }
  }

  public async getCurrentAdminProfile(): Promise<APIResponse<IAdmin>> {
    try {
      const response = (await this.get("/admin/getme")) as AxiosResponse;
      return right(Result.ok<IAdmin>(response.data));
    } catch (error) {
      const errMessage =
        axios.isAxiosError(error) && error.response
          ? error.response.data.message
          : "Connection failed";
      return left(errMessage);
    }
  }

  public async login(rawData: LoginFormType): Promise<APIResponse<void>> {
    try {
      (await this.post("/admin/login", rawData)) as AxiosResponse;

      return right(Result.ok<void>());
    } catch (error) {
      const errMessage =
        axios.isAxiosError(error) && error.response
          ? error.response.data.message
          : "Connection failed";
      return left(errMessage);
    }
  }
}
