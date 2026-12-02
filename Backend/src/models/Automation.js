import mongoose from "mongoose";

const automationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    trigger: {
      type: String,
      enum: [
        "Time-based",
        "Energy threshold",
        "Weather condition",
        "Price signal",
      ],
      required: true,
    },
    devices: {
      type: [{ type: String, enum: ["HVAC", "Lights", "EV Charger", "Sprinkler", "Dishwasher", "Boiler"] }],
      default: [],
    },
    enabled: { type: Boolean, default: true },
  },
  { timestamps: true }
);

automationSchema.index({ userId:  1, createdAt: -1 });

export const Automation =
  mongoose.models.Automation ?? mongoose.model("Automation", automationSchema);
