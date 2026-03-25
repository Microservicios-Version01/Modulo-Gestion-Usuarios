export interface IRegisterUser {
  email: string;
  username: string;
  password: string;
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
