import { Module } from '@nestjs/common';
import { SeedService } from './seed.service';
import { UsuarioModule } from '../services/users/usuario.module';

@Module({
  imports: [UsuarioModule],
  controllers: [],
  providers: [SeedService],
})
export class SeedModule {}
