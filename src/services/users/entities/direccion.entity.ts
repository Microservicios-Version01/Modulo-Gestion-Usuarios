import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Usuario } from './user.entity';

@Entity('direccion')
export class Direccion {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ nullable: false })
  pais: string;

  @Column({ nullable: false })
  calle: string;

  @Column({ nullable: false })
  ciudad: string;

  @Column({ nullable: false })
  numero: string;

  @Column({ nullable: false })
  provincia: string;

  @Column({ nullable: true })
  codigopostal?: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToOne(() => Usuario, (usuario) => usuario.direccion, {
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  usuario: Usuario;
}
