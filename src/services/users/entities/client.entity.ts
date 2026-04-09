import { ChildEntity, Column } from 'typeorm';
import { Usuario } from './user.entity';
import { IsOptional } from 'class-validator';

@ChildEntity('Cliente')
export class Cliente extends Usuario {
  @Column({ nullable: true, length: 80 })
  fullName: string;

  @Column({ nullable: true })
  foto?: string;

  @Column({ nullable: true, length: 2 })
  edad?: string;

  @Column({ nullable: true })
  telefono?: number;

  @Column({ nullable: true })
  google_id?: string;

  // @Column({ nullable: true, type: 'decimal', precision: 5, scale: 2 })
  // comision: number;
}
