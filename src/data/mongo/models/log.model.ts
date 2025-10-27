import moongose from 'mongoose';

const logSchema = new moongose.Schema({
  level: {
    type: String,
    enum: ['low', 'medium', 'high'],
  },
  message: {
    type: String,
    required: true,
  },
  origin: { type: String },
  createdAt: {
    type: String,
    default: new Date(),
  },
});

export const LogModel = moongose.model('Log', logSchema);
