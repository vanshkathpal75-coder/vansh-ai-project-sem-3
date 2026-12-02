import mongoose from "mongoose";

const notificationDefaults = {
  "usage-alerts": true,
  "savings-reports": true,
  "anomaly-detect": false,
  "peak-warnings": true,
};

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
    },
    passwordHash: { type: String, required: true, select: false },
    address: { type: String, default: "", maxlength: 200 },
    gridZone: { type: String, default: "", maxlength: 100 },
    settings: {
      tariffRate: { type: Number, default: 14, min: 5, max: 40 },
      notifications: {
        type: Map,
        of: Boolean,
        default: notificationDefaults,
      },
    },
  },
  { timestamps: true }
);

export const User = mongoose.models.User ?? mongoose.model("User", userSchema);
