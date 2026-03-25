export interface JwtPayload {
  id: string;
  email: string;
  username: string;
  tipo: string; // 'cliente' | 'administrador'
  cargo?: string; // 'empleado' | 'gerente' (solo si es admin)
}
