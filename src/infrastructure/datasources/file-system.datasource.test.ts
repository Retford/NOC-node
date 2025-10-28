import fs from 'fs';
import path from 'path';
import { FileSystemDatasource } from './file-system.datasource';
import { LogEntity, LogSeverityLevel } from '../../domain/entities/log.entity';

describe('file-system.datasource', () => {
  const logPath = path.join(__dirname, '../../../logs');

  beforeEach(() => {
    fs.rmSync(logPath, { recursive: true, force: true });
  });

  test('should create log files if they do not exists', () => {
    new FileSystemDatasource();
    const files = fs.readdirSync(logPath);

    expect(files).toEqual(['logs-all.log', 'logs-high.log', 'logs-medium.log']);
  });

  test('should save a log in logs-all.log', () => {
    const logDataSource = new FileSystemDatasource();

    const log = new LogEntity({
      message: 'test',
      level: LogSeverityLevel.low,
      origin: 'file-system.datasource.test.ts',
    });

    logDataSource.saveLogs(log);

    const allLogs = fs.readFileSync(`${logPath}/logs-all.log`, 'utf-8');

    expect(allLogs).toContain(JSON.stringify(log));
  });

  test('should save a log in logs-all.log and logs-medium.log', () => {
    const logDataSource = new FileSystemDatasource();

    const log = new LogEntity({
      message: 'test',
      level: LogSeverityLevel.medium,
      origin: 'file-system.datasource.test.ts',
    });

    logDataSource.saveLogs(log);

    const allLogs = fs.readFileSync(`${logPath}/logs-all.log`, 'utf-8');
    const allMediumLogs = fs.readFileSync(
      `${logPath}/logs-medium.log`,
      'utf-8'
    );

    expect(allLogs).toContain(JSON.stringify(log));
    expect(allMediumLogs).toContain(JSON.stringify(log));
  });

  test('should save a log in logs-all.log and logs-high.log', () => {
    const logDataSource = new FileSystemDatasource();

    const log = new LogEntity({
      message: 'test',
      level: LogSeverityLevel.high,
      origin: 'file-system.datasource.test.ts',
    });

    logDataSource.saveLogs(log);

    const allLogs = fs.readFileSync(`${logPath}/logs-all.log`, 'utf-8');
    const allHighLogs = fs.readFileSync(`${logPath}/logs-high.log`, 'utf-8');

    expect(allLogs).toContain(JSON.stringify(log));
    expect(allHighLogs).toContain(JSON.stringify(log));
  });

  test('should return all logs', async () => {
    const logDatasource = new FileSystemDatasource();

    const logLow = new LogEntity({
      message: 'log-low',
      level: LogSeverityLevel.low,
      origin: 'low',
    });

    const logMedium = new LogEntity({
      message: 'log-medium',
      level: LogSeverityLevel.medium,
      origin: 'medium',
    });

    const logHigh = new LogEntity({
      message: 'log-high',
      level: LogSeverityLevel.high,
      origin: 'high',
    });

    await logDatasource.saveLogs(logLow);
    await logDatasource.saveLogs(logMedium);
    await logDatasource.saveLogs(logHigh);

    const logsLow = await logDatasource.getLogs(LogSeverityLevel.low);
    const logsMedium = await logDatasource.getLogs(LogSeverityLevel.medium);
    const logsHigh = await logDatasource.getLogs(LogSeverityLevel.high);

    expect(logsLow).toEqual(
      expect.arrayContaining([logLow, logMedium, logHigh])
    );
    expect(logsMedium).toEqual(expect.arrayContaining([logMedium]));
    expect(logsHigh).toEqual(expect.arrayContaining([logHigh]));
  });

  test('should not throw an error if path exists', () => {
    new FileSystemDatasource();
    new FileSystemDatasource();

    expect(true).toBeTruthy();
  });

  test('should return empty array when file is empty', async () => {
    const logDatasource = new FileSystemDatasource();
    const logsLow = await logDatasource.getLogs(LogSeverityLevel.low);
    const logsMedium = await logDatasource.getLogs(LogSeverityLevel.medium);
    const logsHigh = await logDatasource.getLogs(LogSeverityLevel.high);

    expect(logsLow.length).toBe(0);
    expect(logsMedium.length).toBe(0);
    expect(logsHigh.length).toBe(0);
    expect(logsLow).toBeInstanceOf(Object);
    expect(logsMedium).toBeInstanceOf(Object);
    expect(logsHigh).toBeInstanceOf(Object);
  });

  test('should throw an error if severity level is not defined', async () => {
    const logDatasource = new FileSystemDatasource();
    const customSeverityLevel = 'SUPER_MEGA_HIGH' as LogSeverityLevel;

    try {
      await logDatasource.getLogs(customSeverityLevel);
      expect(true).toBeFalsy();
    } catch (error) {
      const errorString = `${error}`;
      expect(errorString).toContain(`${customSeverityLevel} not implemented`);
    }
  });
});
