import moongose from 'mongoose';

const logSchema = new moongose.Schema({
  level: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'low',
  },
  message: {
    type: String,
    required: true,
  },
  origin: { type: String },
  createdAt: {
    type: Date,
    default: new Date(),
  },
});

export const LogModel = moongose.model('Log', logSchema);
