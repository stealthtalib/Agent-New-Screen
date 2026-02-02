import {
  createSlice,
  type PayloadAction,
  createAsyncThunk,
} from "@reduxjs/toolkit";
import { adminService } from "../services";

import type { RootState } from "@/store/store";
import type { LoginFormType } from "../components/LoginForm";
import type { IAdmin } from "../types/admin";
import type { IModule } from "../types/module";

type StatusType = "idle" | "loading" | "succeeded" | "failed";

export interface AdminState {
  admin: IAdmin | null;
  sidebar: IModule[] | null;
  isAuthenticated: StatusType;
  fetchProfileStatus: StatusType;
  logoutStatus: StatusType;
  error: string | null;
}

const initialAdminState: AdminState = {
  admin: null,
  sidebar: null,
  isAuthenticated: "idle",
  fetchProfileStatus: "idle",
  logoutStatus: "idle",
  error: null,
};

export const login = createAsyncThunk<
  void,
  LoginFormType,
  { rejectValue: string }
>("admin/login", async (data: LoginFormType, thunkAPI) => {
  const result = await adminService.login(data);

  if (result.isLeft()) {
    const error: string = result.value;
    return thunkAPI.rejectWithValue(error);
  } else {
    return result.value.getValue();
  }
});

export const getCurrentAdminProfile = createAsyncThunk<
  IAdmin,
  void,
  { state: RootState }
>("admin/getCurrentAdminProfile", async (_req, thunkAPI) => {
  const result = await adminService.getCurrentAdminProfile();
  if (result.isLeft()) {
    const error: string = result.value;
    return thunkAPI.rejectWithValue(error);
  } else {
    return result.value.getValue();
  }
});

export const logout = createAsyncThunk<void, void, { rejectValue: string }>(
  "admin/logout",
  async (_req, thunkAPI) => {
    const result = await adminService.logout();
    if (result.isLeft()) {
      const error: string = result.value;
      return thunkAPI.rejectWithValue(error);
    }
  }
);

export const getCurrentAdminSideBarModule = createAsyncThunk<
  IModule[],
  void,
  { rejectValue: string }
>("admin/sidebar", async (_req, thunkAPI) => {
  const result = await adminService.getCurrentAdminModules();
  if (result.isLeft()) {
    const error: string = result.value;
    return thunkAPI.rejectWithValue(error);
  } else {
    return result.value.getValue();
  }
});

const adminSlice = createSlice({
  name: "admin",
  initialState: initialAdminState,
  reducers: {},
  extraReducers: (builder) => {
    builder

      .addCase(getCurrentAdminProfile.pending, (state) => {
        state.fetchProfileStatus = "loading";
      })
      .addCase(getCurrentAdminProfile.rejected, (state, action) => {
        state.fetchProfileStatus = "failed";
        state.error = action.payload as string;
      })

      .addCase(
        getCurrentAdminProfile.fulfilled,
        (state, action: PayloadAction<IAdmin>) => {
          state.fetchProfileStatus = "succeeded";
          state.admin = action.payload;
        }
      )
      .addCase(logout.pending, (state) => {
        state.logoutStatus = "loading";
      })
      .addCase(logout.rejected, (state, action) => {
        state.logoutStatus = "failed";
        state.error = action.payload as string;
      })
      .addCase(logout.fulfilled, (state) => {
        state.logoutStatus = "succeeded";
        state.admin = null;
        state.isAuthenticated = "idle";
      })
      .addCase(getCurrentAdminSideBarModule.pending, (state) => {
        state.sidebar = null;
      })
      .addCase(getCurrentAdminSideBarModule.rejected, (state, action) => {
        state.sidebar = null;
        state.error = action.payload as string;
      })
      .addCase(getCurrentAdminSideBarModule.fulfilled, (state, action) => {
        state.sidebar = action.payload;
      });
  },
});

export const getAdminProfileStatus = (state: RootState) =>
  state.admin.fetchProfileStatus;

export const getLogoutStatus = (state: RootState) => state.admin.logoutStatus;

export const getCurrentAdmin = (state: RootState) => state.admin.admin;

export const getCurrentAdminSidebar = (state: RootState) => state.admin.sidebar;

export const getAdminSliceError = (state: RootState) => state.admin.error;

export default adminSlice.reducer;
