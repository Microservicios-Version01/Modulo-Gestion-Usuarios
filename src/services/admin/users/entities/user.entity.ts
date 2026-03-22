import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryColumn,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  ManyToMany,
  JoinTable,
} from 'typeorm';
// import { Permiso } from '../../../permisos/entities/permisos.entity';

@Entity('usuario')
export class Usuario {
  // NOTE: usuario id?
  // va a ser un id, normal, no un uuid,
  // para evitarme problemas por el momento
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ nullable: false, length: 30, unique: true })
  username: string;

  @Column('text', { unique: true, nullable: false })
  email: string;

  @Column({ unique: true, nullable: false, length: 30 })
  password: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @Column('bool', { nullable: false, default: true })
  isActive: boolean;

  @Column({ default: 'cliente' })
  tipo: 'cliente' | 'administrador';
}
