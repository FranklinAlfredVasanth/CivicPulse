export type GrievanceStatus =
  | 'PENDING' | 'ASSIGNED' | 'IN_PROGRESS'
  | 'RESOLVED' | 'CLOSED'  | 'REOPENED';

export type GrievancePriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface Grievance {
  id:                  number;
  grievanceNumber:     string;
  title:               string;
  description:         string;
  category:            string;
  priority:            GrievancePriority;
  status:              GrievanceStatus;
  location:            string;
  zone:                number;
  latitude?:           number;
  longitude?:          number;
  photoUrl?:           string;
  geoTagVerified:      boolean;
  citizenId:           number;
  citizenName:         string;
  assignedOfficerId?:  number;
  assignedOfficerName?: string;
  departmentId?:       number;
  departmentName?:     string;
  slaDeadline?:        string;
  submittedAt:         string;
  updatedAt:           string;
  resolvedAt?:         string;
  resolutionNote?:     string;
}

export interface GrievanceRequest {
  title:          string;
  description:    string;
  categoryId:     number;
  priority:       GrievancePriority;
  location:       string;
  zone:           number;
  latitude?:      number;
  longitude?:     number;
  geoTagVerified: boolean;
}

export interface AssignRequest {
  grievanceId:       number;
  officerId:         number;
  assignmentReason?: string;
}

export interface StatusUpdateRequest {
  grievanceId:     number;
  status:          GrievanceStatus;
  resolutionNote?: string;
  photoUrl?:       string;
}

export interface GrievanceFilterParams {
  status?:       GrievanceStatus;
  priority?:     GrievancePriority;
  departmentId?: number;
  zone?:         number;
  page?:         number;
  size?:         number;
}