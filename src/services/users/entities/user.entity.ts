import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  CreateDateColumn,
  Entity,
  OneToOne,
  PrimaryGeneratedColumn,
  TableInheritance,
  UpdateDateColumn,
} from 'typeorm';
import { Direccion } from './direccion.entity';

@TableInheritance({
  column: {
    name: 'tipo',
    type: 'varchar',
  },
  pattern: 'STI',

  // NOTE: Por ahora, typeORM no permite la herencia en tablas separadas
})
@Entity('usuario')
export class Usuario {
  // TODO: Ingresar imagenes

  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ nullable: false, length: 30, unique: true })
  username: string;

  @Column('text', { unique: true, nullable: false })
  email: string;

  @Column({ unique: true, nullable: false, length: 255, select: false })
  password: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @Column('bool', { nullable: false, default: true })
  isActive: boolean;

  @Column()
  tipo: string;

  // BUG: Tuve que ingresar el cargo en usuario, ya que no me lo guardaba al crear un administrador, me salia null
  //! Lo necesito para los permisos.
  @Column({ nullable: true })
  cargo?: string;

  @Column('text', { nullable: true })
  imageUrl: string | null;

  @OneToOne(() => Direccion, (direccion) => direccion.usuario, {
    nullable: true,
    eager: true,
  })
  direccion: Direccion | null;

  @BeforeInsert()
  checkFieldsBeforeInsert() {
    this.email = this.email.toLowerCase().trim();
  }

  @BeforeUpdate()
  checkFieldsBeforeUpdate() {
    this.checkFieldsBeforeInsert();
  }
}
