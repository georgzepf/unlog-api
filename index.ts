import Server from './lib/server.ts';

const server: Server = new Server();
await server.start();
