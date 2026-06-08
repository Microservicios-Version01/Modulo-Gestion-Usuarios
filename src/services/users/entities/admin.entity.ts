import { ChildEntity, Column } from 'typeorm';
import { Usuario } from './user.entity';

@ChildEntity('Administrador')
export class Administrador extends Usuario {
  @Column({ nullable: false, length: 80 })
  fullName: string;

  @Column({ nullable: true, type: 'int' })
  edad?: number;

  // NOTE: Esto cambiarlo a texto (para que se puede agregar el (+34), o si no, ideate otra forma de guardar el formato completo del numero)
  @Column({ nullable: true })
  telefono?: number;

  // @Column({ nullable: true })
  // departamento: string;

  // @ManyToMany(() => Permiso, { cascade: true })
  // @JoinTable({ name: 'usuario_permisos' })
  // permits: Permiso[]; // muchos usuarios, pueden tener muchos permisos
}
