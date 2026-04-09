export interface IRegisterUser {
  email: string;
  username: string;
  password: string;
  tipo?: string;
}
export interface IRegisterAdmin {
  email: string;
  username: string;
  password: string;
  cargo?: string;
  fullName: string;
  foto?: string;
  edad?: string;
  tipo?: string;
}

export interface IRegisterClient {
  email: string;
  username: string;
  password: string;
  fullName?: string;
  foto?: string;
  edad?: string;
  google_id?: string;
  tipo?: string;
}

export interface ILoginUser {
  email: string;
  password: string;
}

// Todos opcionales: el usuario actualiza solo lo que quiere
export interface IUpdateUser {
  username?: string;
  email?: string;
  isActive?: boolean;
  tipo?: 'cliente' | 'administrador';
}

export interface IChangePassword {
  id: string;
  oldPassword: string;
  newPassword: string;
}

export interface JwtPayload {
  id: string;
  email: string;
  username: string;
  tipo: string; // 'cliente' | 'administrador'
  cargo?: string; // 'empleado' | 'gerente' (solo si es admin)
}
