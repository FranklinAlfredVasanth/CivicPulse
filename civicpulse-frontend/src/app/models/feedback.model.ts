export interface Feedback {
  id: number;
  grievanceId: number;
  grievanceNumber: string;
  grievanceTitle: string;
  citizenId: number;
  rating: number;
  comment?: string;
  reopened: boolean;
  submittedAt: string;
}

export interface FeedbackRequest {
  grievanceId: number;
  rating: number;
  comment?: string;
  reopen: boolean;
}