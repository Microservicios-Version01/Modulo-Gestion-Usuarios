import { ChildEntity, Column } from 'typeorm';
import { Usuario } from './user.entity';

@ChildEntity('Administrador')
export class Administrador extends Usuario {
  @Column({ nullable: false, length: 80 })
  fullName: string;

  @Column({ nullable: true })
  foto?: string;

  @Column({ nullable: true, length: 2 })
  edad?: string;

  @Column({ nullable: true })
  telefono?: number;

  // @Column({ nullable: true })
  // departamento: string;

  // @ManyToMany(() => Permiso, { cascade: true })
  // @JoinTable({ name: 'usuario_permisos' })
  // permits: Permiso[]; // muchos usuarios, pueden tener muchos permisos
}
