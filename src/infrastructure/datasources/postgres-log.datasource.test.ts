import { PostgresLogDatasource } from './postgres-log.datasource';
import { LogEntity, LogSeverityLevel } from '../../domain/entities/log.entity';

jest.mock('../../generated/prisma', () => {
  const createMock = jest.fn().mockResolvedValue({ id: 'log-id-123' });
  const findManyMock = jest.fn().mockResolvedValue([]);
  return {
    PrismaClient: jest.fn().mockImplementation(() => ({
      logModel: { create: createMock, findMany: findManyMock },
      $connect: jest.fn(),
      $disconnect: jest.fn(),
    })),
    SeverityLevel: {
      LOW: 'LOW',
      MEDIUM: 'MEDIUM',
      HIGH: 'HIGH',
    },
  };
});

describe('PostgresLogDatasource', () => {
  let datasource: PostgresLogDatasource;
  let consoleSpy: jest.SpyInstance;

  const log = new LogEntity({
    level: LogSeverityLevel.high,
    message: 'Error grave en sistema',
    origin: 'postgres-log.datasource.test.ts',
  });

  beforeEach(() => {
    datasource = new PostgresLogDatasource();
    consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('should create a log and print its id', async () => {
    await datasource.saveLogs(log);

    expect(consoleSpy).toHaveBeenCalledTimes(1);
    expect(consoleSpy).toHaveBeenCalledWith(
      'Postgres log created',
      'log-id-123'
    );
  });

  test('should get logs by severity level', async () => {
    const logs = await datasource.getLogs(LogSeverityLevel.high);
    expect(Array.isArray(logs)).toBe(true);
  });
});
