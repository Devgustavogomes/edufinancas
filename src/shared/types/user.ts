export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface AuthPayload {
  id: string;
  name: string;
  email: string;
  exp: number;
}
