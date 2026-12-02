import mongoose from "mongoose";
import { Automation } from "./models/Automation.js";
import { Task } from "./models/Task.js";
import { User } from "./models/User.js";

function plain(document) {
  if (!document) return null;
  const value = typeof document.toObject === "function" ? document.toObject() : document;
  const { _id, __v, passwordHash, ...fields } = value;
  return { id: String(_id ?? value.id), ...fields, ...(passwordHash ? { passwordHash } : {}) };
}

function scopedId(id) {
  return new mongoose.Types.ObjectId(id);
}

export const store = {
  users: {
    async findByEmail(email) {
      return plain(await User.findOne({ email }).select("+passwordHash").lean());
    },
    async findById(id) {
      return plain(await User.findById(scopedId(id)).lean());
    },
    async create(input) {
      return plain(await User.create(input));
    },
    async updateProfile(id, updates) {
      const set = {};
      if (updates.name !== undefined) set.name = updates.name;
      if (updates.address !== undefined) set.address = updates.address;
      if (updates.gridZone !== undefined) set.gridZone = updates.gridZone;
      if (updates.tariffRate !== undefined) set["settings.tariffRate"] = updates.tariffRate;
      if (updates.notifications !== undefined) {
        for (const [key, value] of Object.entries(updates.notifications)) {
          set[`settings.notifications.${key}`] = value;
        }
      }
      return plain(
        await User.findByIdAndUpdate(scopedId(id), { $set: set }, { new: true, runValidators: true }).lean()
      );
    },
  },
  tasks: {
    async list(userId) {
      return (await Task.find({ userId: scopedId(userId) }).sort({ createdAt: -1 }).lean()).map(plain);
    },
    async findById(userId, id) {
      return plain(await Task.findOne({ _id: scopedId(id), userId: scopedId(userId) }).lean());
    },
    async create(userId, input) {
      return plain(await Task.create({ ...input, userId: scopedId(userId) }));
    },
    async update(userId, id, updates) {
      return plain(
        await Task.findOneAndUpdate(
          { _id: scopedId(id), userId: scopedId(userId) },
          { $set: updates },
          { new: true, runValidators: true }
        ).lean()
      );
    },
    async delete(userId, id) {
      return Boolean(await Task.findOneAndDelete({ _id: scopedId(id), userId: scopedId(userId) }));
    },
  },
  automations: {
    async list(userId) {
      return (await Automation.find({ userId: scopedId(userId) }).sort({ createdAt: -1 }).lean()).map(plain);
    },
    async findById(userId, id) {
      return plain(
        await Automation.findOne({ _id: scopedId(id), userId: scopedId(userId) }).lean()
      );
    },
    async create(userId, input) {
      return plain(await Automation.create({ ...input, userId: scopedId(userId) }));
    },
    async update(userId, id, updates) {
      return plain(
        await Automation.findOneAndUpdate(
          { _id: scopedId(id), userId: scopedId(userId) },
          { $set: updates },
          { new: true, runValidators: true }
        ).lean()
      );
    },
    async delete(userId, id) {
      return Boolean(
        await Automation.findOneAndDelete({ _id: scopedId(id), userId: scopedId(userId) })
      );
    },
  },
};
