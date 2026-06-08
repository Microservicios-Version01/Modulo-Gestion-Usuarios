import { ChildEntity, Column } from 'typeorm';
import { Usuario } from './user.entity';

@ChildEntity('Cliente')
export class Cliente extends Usuario {
  @Column({ nullable: true, length: 80 })
  fullName: string;

  @Column({ nullable: true, type: 'int' })
  edad?: number;

  // NOTE: Esto cambiarlo a texto (para que se puede agregar el (+34), o si no, ideate otra forma de guardar el formato completo del numero)
  @Column({ nullable: true })
  telefono?: number;

  @Column({ nullable: true })
  google_id?: string;

  // @Column({ nullable: true, type: 'decimal', precision: 5, scale: 2 })
  // comision: number;
}
