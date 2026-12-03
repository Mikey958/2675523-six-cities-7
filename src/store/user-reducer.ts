import { createReducer } from '@reduxjs/toolkit';
import { setAuthorizationStatus, setUserInfo } from './action';
import { checkAuth, login } from './auth-actions';
import { AuthorizationStatus, type AuthorizationStatus as AuthorizationStatusType } from '../types/authorization-status';
import { type UserInfo } from '../types/user';

export type UserState = {
  authorizationStatus: AuthorizationStatusType;
  info: UserInfo | null;
};

export const initialUserState: UserState = {
  authorizationStatus: AuthorizationStatus.Unknown,
  info: null,
};

const userReducer = createReducer(initialUserState, (builder) => {
  builder
    .addCase(setAuthorizationStatus, (state, action) => {
      state.authorizationStatus = action.payload;
    })
    .addCase(setUserInfo, (state, action) => {
      state.info = action.payload;
    })
    .addCase(checkAuth.pending, (state) => {
      state.authorizationStatus = AuthorizationStatus.Unknown;
    })
    .addCase(checkAuth.fulfilled, (state, action) => {
      state.info = action.payload;
    })
    .addCase(checkAuth.rejected, (state) => {
      state.authorizationStatus = AuthorizationStatus.NoAuth;
      state.info = null;
    })
    .addCase(login.fulfilled, (state, action) => {
      state.authorizationStatus = AuthorizationStatus.Auth;
      state.info = action.payload;
    })
    .addCase(login.rejected, (state) => {
      state.authorizationStatus = AuthorizationStatus.NoAuth;
      state.info = null;
    });
});

export default userReducer;
