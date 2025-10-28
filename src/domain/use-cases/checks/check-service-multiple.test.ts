import { LogEntity } from '../../entities/log.entity';
import { LogRepository } from '../../repository/log.repository';
import { CheckServiceMultiple } from './check-service-multiple';
describe('check-service-multiple', () => {
  const mockRepositoryOne: LogRepository = {
    getLogs: jest.fn(),
    saveLogs: jest.fn(),
  };

  const mockRepositoryTwo: LogRepository = {
    getLogs: jest.fn(),
    saveLogs: jest.fn(),
  };

  const mockRepositoryThree: LogRepository = {
    getLogs: jest.fn(),
    saveLogs: jest.fn(),
  };

  const successCallback = jest.fn();
  const errorCallback = jest.fn();

  const checkService = new CheckServiceMultiple(
    [mockRepositoryOne, mockRepositoryTwo, mockRepositoryThree],
    successCallback,
    errorCallback
  );

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should call successCallback when fetch returns true', async () => {
    const wasOk = await checkService.execute('https://google.com');

    expect(wasOk).toBe(true);
    expect(successCallback).toHaveBeenCalled();
    expect(errorCallback).not.toHaveBeenCalled();
    expect(mockRepositoryOne.saveLogs).toHaveBeenCalledWith(
      expect.any(LogEntity)
    );
    expect(mockRepositoryTwo.saveLogs).toHaveBeenCalledWith(
      expect.any(LogEntity)
    );
    expect(mockRepositoryThree.saveLogs).toHaveBeenCalledWith(
      expect.any(LogEntity)
    );
  });

  test('should call errorCallback when fetch returns false', async () => {
    const wasOk = await checkService.execute(
      'https://12312145631134515asd1as5da1sd.com'
    );

    expect(wasOk).toBe(false);
    expect(successCallback).not.toHaveBeenCalled();
    expect(errorCallback).toHaveBeenCalled();
    expect(mockRepositoryOne.saveLogs).toHaveBeenCalledWith(
      expect.any(LogEntity)
    );
    expect(mockRepositoryTwo.saveLogs).toHaveBeenCalledWith(
      expect.any(LogEntity)
    );
    expect(mockRepositoryThree.saveLogs).toHaveBeenCalledWith(
      expect.any(LogEntity)
    );
  });
});
