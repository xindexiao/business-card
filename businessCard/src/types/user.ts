/** 系统用户（与 mock / 后端约定一致） */
export type UserStatus = 'ACTIVE' | 'INACTIVE'

export interface SystemUser {
  id: string
  username: string
  displayName: string
  phone: string
  email?: string
  deptId: string
  deptName: string
  subDeptId?: string
  subDeptName?: string
  roleIds: string[]
  roleNames: string[]
  status: UserStatus
  tenantId: string
  createTime: string
  updateTime: string
}

export interface UserListQuery {
  pageNum?: number
  pageSize?: number
  displayName?: string
  phone?: string
  deptId?: string
  roleId?: string
  status?: string
}

export interface UserListResult {
  list: SystemUser[]
  total: number
  pageNum: number
  pageSize: number
}

export interface UserFormPayload {
  username: string
  displayName: string
  phone: string
  email?: string
  deptId: string
  subDeptId?: string
  roleIds: string[]
}

export interface DeptOption {
  label: string
  value: string
  level: 1 | 2
  parentId?: string
}

export interface RoleOption {
  id: string
  roleName: string
  roleCode: string
  status: UserStatus
}

