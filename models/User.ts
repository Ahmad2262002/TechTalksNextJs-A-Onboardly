import { Schema, model, models, Document, Model } from 'mongoose';

export type UserRole = 'user' | 'admin';

export interface IUser extends Document {
  name: string;
  email: string;
  image?: string;
  role: UserRole;
  companyId: any;
  provider?: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: {
      type: String,
      required: true,
      unique: true, // ✅ FIXED
      lowercase: true,
    },
    image: String,
    role: { type: String, default: 'user' },
    provider: String,
    companyId: { type: Schema.Types.ObjectId, ref: 'Company' },
  },
  { timestamps: true }
);

export default (models.User as Model<IUser>) ||
  model<IUser>('User', UserSchema);
