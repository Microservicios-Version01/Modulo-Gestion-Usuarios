import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  TableInheritance,
  UpdateDateColumn,
} from 'typeorm';

@TableInheritance({
  column: {
    name: 'tipo',
    type: 'varchar',
  },
  pattern: 'STI',
  /*
    Por ahora typeORM no permite la herencia por tablas separadas, tambien puedes optar por usar relaciones de tabla 1 a 1 de cliente/admin a usuario
  */
})
@Entity('usuario')
export class Usuario {
  // TODO: Crear perfiles e ingresar imagenes

  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ nullable: false, length: 30, unique: true })
  username: string;

  @Column('text', { unique: true, nullable: false })
  email: string;

  @Column({ unique: true, nullable: false, length: 30, select: false })
  password: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @Column('bool', { nullable: false, default: true })
  isActive: boolean;

  @Column({ default: 'cliente' })
  tipo: 'cliente' | 'administrador';

  @BeforeInsert()
  checkFieldsBeforeInsert() {
    this.email = this.email.toLowerCase().trim();
  }

  @BeforeUpdate()
  checkFieldsBeforeUpdate() {
    this.checkFieldsBeforeInsert();
  }
}
