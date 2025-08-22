export interface RegisterFormValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface LoginFormValues {
  email: string;
  password: string;
}

export interface User {
  uid: string;
  email: string;
  displayName: string;
  createdAt: Date;
}

export interface AuthError {
  code: string;
  message: string;
}
