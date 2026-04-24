import type {
  DeptOption,
  RoleOption,
  SystemUser,
  UserFormPayload,
  UserListQuery,
  UserListResult,
  UserStatus,
} from '../types/user'
import { http } from '@/utils/http'

type AcUserCreateUpdPayload = UserFormPayload & { status: UserStatus }

const API_BASE = '/api/ac'

export async function acDeptList(): Promise<DeptOption[]> {
  return http.get<DeptOption[]>(`${API_BASE}/dept/list`)
}

export async function acRoleList(): Promise<RoleOption[]> {
  return http.get<RoleOption[]>(`${API_BASE}/role/list`)
}

export async function acUserGet(id: string): Promise<SystemUser> {
  return http.get<SystemUser>(`${API_BASE}/user/${encodeURIComponent(id)}`)
}

export async function acUserList(query: UserListQuery): Promise<UserListResult> {
  return http.get<UserListResult>(`${API_BASE}/user/list`, query as Record<string, unknown>)
}

export async function acUserAdd(payload: AcUserCreateUpdPayload): Promise<SystemUser> {
  return http.post<SystemUser>(`${API_BASE}/user/add`, payload)
}

export async function acUserUpd(id: string, payload: AcUserCreateUpdPayload): Promise<SystemUser> {
  return http.put<SystemUser>(`${API_BASE}/user/${encodeURIComponent(id)}/upd`, payload)
}

