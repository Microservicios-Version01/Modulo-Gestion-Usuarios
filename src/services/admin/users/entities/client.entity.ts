import { ChildEntity, Column } from 'typeorm';
import { Usuario } from './user.entity';
import { IsNotEmpty, IsString, Length } from 'class-validator';

@ChildEntity('Cliente')
export class Cliente extends Usuario {
  @Column({ nullable: false, length: 80, unique: true })
  fullName: string;

  @Column({ nullable: true })
  foto: string;

  @Column({ nullable: false, length: 2 })
  edad: string;

  @Column({ nullable: true })
  google_id: string;

  // @Column({ nullable: true, type: 'decimal', precision: 5, scale: 2 })
  // comision: number;
}
