/**
 * 权限检查 Hook
 * 用于检查当前用户是否具有特定权限
 */

/**
 * 权限检查函数
 * @param permission - 权限标识，支持单个权限或权限数组
 * @returns boolean - 是否拥有该权限
 */
function hasPermission(permission: string | string[]): boolean {
  // 从 localStorage 中获取用户权限信息
  const userPermissionsStr = localStorage.getItem('userPermissions')
  const userPermissions = userPermissionsStr ? JSON.parse(userPermissionsStr) : []

  // 支持单个权限或权限数组
  if (Array.isArray(permission)) {
    return permission.some(p => userPermissions.includes(p))
  }

  return userPermissions.includes(permission)
}

/**
 * 权限管理 Hook
 */
export function usePermission() {
  return {
    hasPermission
  }
}
