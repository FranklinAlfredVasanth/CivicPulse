export interface Officer {
  id: number;
  userId: number;
  name: string;
  email: string;
  phone: string;
  employeeId: string;
  departmentId: number;
  departmentName: string;
  assignedZones: number[];
  activeLoad: number;
  status: 'ACTIVE' | 'INACTIVE' | 'ON_LEAVE';
  createdAt: string;
}

export interface OfficerRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  employeeId: string;
  departmentId: number;
  assignedZones: number[];
}

export interface OfficerLoadInfo {
  officerId: number;
  name: string;
  avatar: string;
  departmentName: string;
  assignedZones: number[];
  activeLoad: number;
  matchType?: 'ZONE_MATCH' | 'DEPT_FALLBACK';
  recommended?: boolean;
}