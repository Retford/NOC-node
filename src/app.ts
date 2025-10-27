import { envs } from './config/plugin/envs.plugin';
import { MongoDatabase } from './data/mongo/init';
import { LogModel } from './data/mongo/models/log.model';
import { PrismaClient } from './generated/prisma';
import { Server } from './presentation/server';

(async () => {
  main();
})();

async function main() {
  await MongoDatabase.connect({
    mongoUrl: envs.MONGO_URL,
    dbName: envs.MONGO_DB_NAME,
  });

  // const prisma = new PrismaClient();
  // const newLog = await prisma.logModel.create({
  //   data: {
  //     level: 'HIGH',
  //     message: 'Test message',
  //     origin: 'App.ts',
  //   },
  // });

  // console.log(newLog);

  // const logs = await prisma.logModel.findMany({
  //   where: {
  //     level: 'HIGH',
  //   },
  // });
  // console.log(logs);

  // Crear una colección
  // const newLog = await LogModel.create({
  //   message: 'Test message desde Mongo',
  //   origin: 'App.ts',
  //   level: 'low',
  // });

  // await newLog.save();

  // const logs = await LogModel.find();
  // console.log(logs);

  Server.start();

  // console.log(envs);
}
