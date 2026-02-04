/* Esto es un archivo de barril */
// Quiere decir, que es un archivo, que proporciona un punto de entrada unico
// para todos los exports de la carpeta config

export * from './envs';
export * from './services';

//con esto, puedes hacer esto 'import { envs, PRODUCTS_SERVICE } from "./config"'
//asi, simplificas los imports, en vez de hacerlo de la manera tradicional
