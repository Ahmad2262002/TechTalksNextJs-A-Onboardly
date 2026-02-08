import { Schema, model, models, Document, Model, Types } from 'mongoose';

export type ExperienceType =
  | 'Struggle'
  | 'Warning'
  | 'Tip'
  | 'Expectation vs Reality';

export type ExperienceTimePeriod =
  | 'Week 1'
  | 'Month 1'
  | 'Month 3';

export interface IExperience extends Document {
  userId: Types.ObjectId;
  companyId: Types.ObjectId;

  title: string;                 // NEW
  content: string;
  expectation?: string;          // NEW

  type: ExperienceType;
  tags: string[];

  timePeriod: ExperienceTimePeriod;

  helpfulCount: number;          // NEW
  isAnonymous: boolean;          // NEW
  isDeleted: boolean;            // NEW

  createdAt: Date;
  updatedAt: Date;
}

const ExperienceSchema = new Schema<IExperience>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    companyId: { type: Schema.Types.ObjectId, ref: 'Company', required: true },

    title: { type: String, required: true, maxlength: 120 },
    content: { type: String, required: true },
    expectation: String,

    type: {
      type: String,
      enum: ['Struggle', 'Warning', 'Tip', 'Expectation vs Reality'],
      required: true,
    },

    tags: { type: [String], default: [] },

    timePeriod: {
      type: String,
      enum: ['Week 1', 'Month 1', 'Month 3'],
      required: true,
    },

    helpfulCount: { type: Number, default: 0 },
    isAnonymous: { type: Boolean, default: false },
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

//
// 🚀 CRITICAL INDEXES FOR ANALYTICS
//
ExperienceSchema.index({ companyId: 1, timePeriod: 1, type: 1 });
ExperienceSchema.index({ userId: 1, createdAt: -1 });
ExperienceSchema.index({ tags: 1 });
ExperienceSchema.index({ content: 'text', title: 'text' });

export default (models.Experience as Model<IExperience>) ||
  model<IExperience>('Experience', ExperienceSchema);
