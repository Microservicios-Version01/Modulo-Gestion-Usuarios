import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { env } from 'process';
import { PrismaClient } from '@prisma/client';

// INSTANCIA UNICA DEL DRIVER PRISMA

// Para prisma 7, se tiene que crear un singleton
//Singleton:
//Patron de diseño creacional que asegura que una clase tenga una sola instancia
// y proporciona un punto de acceso global a ella
// en pocas palabras, un acceso global de mi aplicacion a esta clase, prisma, NO instanciada
@Injectable() //indica al sistema, que la clase, puede ser (instanciada, guardad y compartida, e inyectada en otras clases)
// implements OnModuleInit, OnModuleDestroy
export class PrismaService extends PrismaClient {
  constructor() {
    const connectionString = `${env.DATABASE_URL}`; //URL de la connexion
    const adapter = new PrismaPg({ connectionString }); //Creamos el adaptador (Docs)

    super({
      //pasa el adaptador a PrismaClient
      adapter,
    });
  }

  // async onModuleInit() {
  //   await this.$connect();
  // }

  // async onModuleDestroy() {
  //implementacion de la interfaz OnModuleDestroy
  // Se desconecta a la base de datos, cuando se apaga la aplicacion(modulo)
  //   await this.$disconnect();
  // }
}
