import axios from "axios";
import type { User } from "./AccountContext";

export const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
export const USERS_API = `${HTTP_SERVER}/api/users`;
// Sends the session cookie (connect.sid) with every request
const axiosWithCredentials = axios.create({ withCredentials: true });

export const signin = async (credentials: { username: string; password: string }) => {
  const response = await axiosWithCredentials.post(`${USERS_API}/signin`, credentials);
  return response.data as User;
};

export const signup = async (user: { username: string; password: string; role?: string }) => {
  const response = await axiosWithCredentials.post(`${USERS_API}/signup`, user);
  return response.data as User;
};

export const updateUser = async (user: User) => {
  const response = await axiosWithCredentials.put(`${USERS_API}/${user._id}`, user);
  return response.data as User;
};

export const profile = async () => {
  const response = await axiosWithCredentials.get(`${USERS_API}/profile`);
  return response.data as User;
};

export const signout = async () => {
  const response = await axiosWithCredentials.post(`${USERS_API}/signout`);
  return response.data;
};

// Users (§6.2.6): list with optional ?role= and ?name= filters, plus CRUD
export const findUsers = async (role = "", name = "") => {
  const params = new URLSearchParams();
  if (role) params.set("role", role);
  if (name) params.set("name", name);
  const query = params.toString();
  const response = await axiosWithCredentials.get(query ? `${USERS_API}?${query}` : USERS_API);
  return response.data as User[];
};

export const findUserById = async (userId: string) => {
  const response = await axiosWithCredentials.get(`${USERS_API}/${userId}`);
  return response.data as User;
};

export const createUser = async (user: Partial<User>) => {
  const response = await axiosWithCredentials.post(USERS_API, user);
  return response.data as User;
};

export const deleteUser = async (userId: string) => {
  const response = await axiosWithCredentials.delete(`${USERS_API}/${userId}`);
  return response.data;
};
