import { ChildEntity, Column } from 'typeorm';
import { Usuario } from './user.entity';

@ChildEntity('administrador')
export class Administrador extends Usuario {
  @Column({ nullable: false })
  cargo: string;

  // @Column({ nullable: true })
  // departamento: string;

  // @ManyToMany(() => Permiso, { cascade: true })
  // @JoinTable({ name: 'usuario_permisos' })
  // permits: Permiso[]; // muchos usuarios, pueden tener muchos permisos
}
