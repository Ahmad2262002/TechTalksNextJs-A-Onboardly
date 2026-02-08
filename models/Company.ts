import { Schema, model, models, Document, Model } from 'mongoose';

export interface ICompany extends Document {
  name: string;
  domain?: string;
  description?: string;
  industry?: string;
  logoUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const CompanySchema = new Schema<ICompany>(
  {
    name: { type: String, required: true, trim: true },
    domain: { type: String },
    description: String,
    industry: String,
    logoUrl: String,
  },
  { timestamps: true }
);

CompanySchema.index({ domain: 1 }, { unique: true, sparse: true });
CompanySchema.index({ name: 'text' });

export default (models.Company as Model<ICompany>) ||
  model<ICompany>('Company', CompanySchema);
