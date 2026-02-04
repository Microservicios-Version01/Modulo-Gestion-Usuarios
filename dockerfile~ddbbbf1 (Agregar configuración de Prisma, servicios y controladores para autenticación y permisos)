FROM node:25-alpine 

WORKDIR /usr/src/app

# indice de dependencia que usa el projecto
COPY package*.json ./

# instalamos dependencias faltantes (que no se hayan preinstalado)
RUN npm install -g pnpm

RUN pnpm install

# Copia todo, del contexto build: "./GateWay" a "usr/src/app"
# Si se hace un rebuild, docker no instala las dependencias nuevamente
# , solo copia el codigo que se a cambiado (si es que se ha cambiado algo)
COPY . .

RUN pnpm prisma generate

EXPOSE 3000
