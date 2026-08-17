import { useTenant } from "./useTenant";

export type Permission = 
  | 'MANAGE_BILLING'
  | 'INVITE_MEMBERS'
  | 'DELETE_PROJECTS'
  | 'EXPORT_CRM_DATA'
  | 'MANAGE_TEAMS'
  | 'EDIT_SETTINGS';

const rolePermissions: Record<string, Permission[]> = {
  OWNER: ['MANAGE_BILLING', 'INVITE_MEMBERS', 'DELETE_PROJECTS', 'EXPORT_CRM_DATA', 'MANAGE_TEAMS', 'EDIT_SETTINGS'],
  ADMIN: ['INVITE_MEMBERS', 'DELETE_PROJECTS', 'EXPORT_CRM_DATA', 'MANAGE_TEAMS', 'EDIT_SETTINGS'],
  MANAGER: ['INVITE_MEMBERS', 'EXPORT_CRM_DATA', 'MANAGE_TEAMS'],
  MEMBER: [],
  VIEWER: [],
};

export const usePermission = (requiredPermission: Permission): boolean => {
  const { currentOrg } = useTenant();
  
  if (!currentOrg || !currentOrg.role) {
    return false;
  }

  const permissions = rolePermissions[currentOrg.role] || [];
  return permissions.includes(requiredPermission);
};
