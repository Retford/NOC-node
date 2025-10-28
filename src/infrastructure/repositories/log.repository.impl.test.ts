import { LogEntity, LogSeverityLevel } from '../../domain/entities/log.entity';
import { LogRepositoryImpl } from './log.repository.impl';

describe('log.repository.impl', () => {
  const newLog = new LogEntity({
    origin: 'log.repository.impl.test.ts',
    message: 'test-message',
    level: LogSeverityLevel.low,
  });

  const mockLogDatasource = {
    saveLogs: jest.fn(),
    getLogs: jest.fn(),
  };

  const logRepositoryImpl = new LogRepositoryImpl(mockLogDatasource);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('saveLog should call the datasource with arguments', async () => {
    await logRepositoryImpl.saveLogs(newLog);

    expect(mockLogDatasource.saveLogs).toHaveBeenCalledWith(newLog);
  });

  test('getLogs should call the datasource with arguments', async () => {
    await logRepositoryImpl.getLogs(LogSeverityLevel.high);
    expect(mockLogDatasource.getLogs).toHaveBeenCalledWith(
      LogSeverityLevel.high
    );
  });
});
