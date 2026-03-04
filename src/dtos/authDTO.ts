export interface SignupDTO {
  name: string;
  email: string;
  password: string;
  phone?: string;
  gender?: string;
  dob?: string; // ISO string
  profilePicUrl?: string;
  address?: string;
  role: UserRoleDTO;

  // Lawyer-specific
  specialization?: string;
  bio?: string;
  experienceYears?: number;
  consultationFee?: number;
  certificates?: string[]; // <-- new field for uploaded certificate URLs
}

export interface LoginDTO {
  email: string;
  password: string;
}

export interface TokenDTO {
  accessToken: string;
  refreshToken: string;
}

export interface RefreshTokenDTO {
  refreshToken: string;
}

export enum UserRoleDTO {
  CLIENT = "CLIENT",
  LAWYER = "LAWYER",
  ADMIN = "ADMIN",
}
