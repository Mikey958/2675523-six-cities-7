import { createAsyncThunk } from '@reduxjs/toolkit';
import { type AxiosInstance } from 'axios';
import { saveToken } from '../services/token';
import { setAuthorizationStatus, setUserInfo } from './action';
import { AuthorizationStatus } from '../types/authorization-status';
import { type UserInfo } from '../types/user';

type AuthInfo = UserInfo & {
  token: string;
};

export type LoginCredentials = {
  email: string;
  password: string;
};

type ThunkConfig = {
  extra: AxiosInstance;
};

const saveAuthInfo = (authInfo: AuthInfo): UserInfo => {
  saveToken(authInfo.token);

  return {
    email: authInfo.email,
    avatarUrl: authInfo.avatarUrl,
  };
};

export const checkAuth = createAsyncThunk<UserInfo, void, ThunkConfig>(
  'user/checkAuth',
  async (_arg, { extra: api, dispatch }) => {
    const { data } = await api.get<AuthInfo>('/login');
    const user = saveAuthInfo(data);
    dispatch(setUserInfo(user));
    dispatch(setAuthorizationStatus(AuthorizationStatus.Auth));
    return user;
  }
);

export const login = createAsyncThunk<UserInfo, LoginCredentials, ThunkConfig>(
  'user/login',
  async (credentials, { extra: api }) => {
    const { data } = await api.post<AuthInfo>('/login', credentials);
    return saveAuthInfo(data);
  }
);
