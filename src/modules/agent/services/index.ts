import { AuthService } from "./authServices";
import { AdminService } from "./adminService"; // Make sure adminService.ts exists in the same folder and is correctly named

const authService = new AuthService();

const adminService = new AdminService(authService);

export { authService, adminService };
