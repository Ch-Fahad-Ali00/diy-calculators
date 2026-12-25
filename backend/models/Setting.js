import mongoose from 'mongoose';

const SettingSchema = new mongoose.Schema({
  siteTitle: { type: String, default: 'DIY Calculators' },
  siteDescription: { type: String, default: 'Free Online Home & DIY Calculator Hub' },
  adsensePublisherId: { type: String, default: '' },
  adsenseEnabled: { type: Boolean, default: true },
  updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

export default mongoose.model('Setting', SettingSchema);