import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { envs } from '../envs';
import { NATS_SERVICE } from '../services';

@Module({
  imports: [
    ClientsModule.register([
      //El metodo register, toma un array de objetos, en donde cada objeto
      {
        // ...representa un cliente de comunicacion(proxy), entre el Gateway y los microservicios, se inyecta en el Controlador del Cliente(Gateway)
        name: NATS_SERVICE, //nombre del token de injeccion(service), para instanciar ClientProxy del microservicio (Productos)
        transport: Transport.NATS, // Estaba en TCP
        options: {
          servers: envs.natsServers,
          // host: envs.productsMicroserviceHost,
          // port: envs.productsMicroservicePort,
        },
      },
      // basicamente solicita los datos al microservicio usando el transporte de comunicacion TCP
    ]),
  ],
  exports: [
    ClientsModule.register([
      //El metodo register, toma un array de objetos, en donde cada objeto
      {
        // ...representa un cliente de comunicacion(proxy), entre el Gateway y los microservicios, se inyecta en el Controlador del Cliente(Gateway)
        name: NATS_SERVICE, //nombre del token de injeccion(service), para instanciar ClientProxy del microservicio (Productos)
        transport: Transport.NATS, // Estaba en TCP
        options: {
          servers: envs.natsServers,
          // host: envs.productsMicroserviceHost,
          // port: envs.productsMicroservicePort,
        },
      },
      // basicamente solicita los datos al microservicio usando el transporte de comunicacion TCP
    ]),
  ],
})
export class NatsModule {}
