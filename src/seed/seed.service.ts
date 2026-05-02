import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { UsuarioService } from '../services/users/usuario.service';
import bcrypt from 'bcrypt';
import { envs } from 'src/config';

@Injectable()
export class SeedService implements OnApplicationBootstrap {
  private readonly logger = new Logger(SeedService.name);

  constructor(private readonly usuarioService: UsuarioService) {}

  async onApplicationBootstrap() {
    await this.executeSeed();
  }

  async executeSeed() {
    const adminEmail = envs.adminEmail;
    const adminPassword = envs.adminSecret;

    try {
      const existingAdmin = await this.usuarioService.findByEmail(adminEmail); // Verificar si ya existe un admin

      // Si YA existe, emite un log
      if (existingAdmin) {
        this.logger.log('Admin inicial ya existe, seed omitido');
        return;
      }

      /// Crear admin inicial
      const adminData = {
        email: `${adminEmail}`,
        username: 'admin_inicial',
        password: bcrypt.hashSync(adminPassword, 10),
        fullName: 'Administrador Principal',
        cargo: 'administrador',
        edad: '30',
      };

      await this.usuarioService.createAdmin(adminData);

      this.logger.log(`Admin inicial creado: ${adminEmail}`);
    } catch (error) {
      this.logger.error(error);
    }
  }
}
