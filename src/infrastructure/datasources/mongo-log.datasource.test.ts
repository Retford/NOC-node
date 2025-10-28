import moongose from 'mongoose';
import { envs } from '../../config/plugin/envs.plugin';
import { MongoDatabase } from '../../data/mongo/init';
import { LogEntity, LogSeverityLevel } from '../../domain/entities/log.entity';
import { MongoLogDatasource } from './mongo-log.datasource';
import { LogModel } from '../../data/mongo/models/log.model';

describe('mongo-log.datasource', () => {
  const logDatasource = new MongoLogDatasource();
  const log = new LogEntity({
    level: LogSeverityLevel.medium,
    message: 'test message',
    origin: 'mongo-log.datasource.test.ts',
  });

  beforeAll(async () => {
    await MongoDatabase.connect({
      dbName: envs.MONGO_DB_NAME,
      mongoUrl: envs.MONGO_URL,
    });
  });

  afterEach(async () => {
    await LogModel.deleteMany();
  });

  afterAll(() => {
    moongose.connection.close();
  });

  test('should create a log', async () => {
    const logSpy = jest.spyOn(console, 'log');

    await logDatasource.saveLogs(log);

    expect(logSpy).toHaveBeenCalled();
    expect(logSpy).toHaveBeenCalledWith(
      'Mongo log created: ',
      expect.any(String)
    );
  });

  test('should get logs', async () => {
    await logDatasource.saveLogs(log);
    await logDatasource.saveLogs(log);

    const logs = await logDatasource.getLogs(LogSeverityLevel.medium);

    expect(logs.length).toBe(2);
    expect(logs[0].level).toBe(LogSeverityLevel.medium);
  });
});
