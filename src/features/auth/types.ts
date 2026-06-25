export interface UserResponse {
  id: number;
  name: string;
  lastName: string;
  displayName: string;
  title: string | null;
  email: string;
  createdAt: string; // ISO datetime
}
