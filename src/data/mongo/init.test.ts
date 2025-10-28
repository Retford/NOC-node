import { MongoDatabase } from './init';
import moongose from 'mongoose';

describe('init MongoDB', () => {
  afterAll(() => {
    moongose.connection.close();
  });

  test('should connect to mongoDB', async () => {
    const connected = await MongoDatabase.connect({
      dbName: process.env.MONGO_DB_NAME!,
      mongoUrl: process.env.MONGO_URL!,
    });

    expect(connected).toBe(true);
  });

  test('should throw an error', async () => {
    try {
      await MongoDatabase.connect({
        dbName: process.env.MONGO_DB_NAME!,
        mongoUrl: 'mongodb://retford:123456@localhost:27017',
      });
      expect(true).toBe(false);
    } catch (error) {
      expect(error).toEqual(expect.any(Error));
    }
  });
});
