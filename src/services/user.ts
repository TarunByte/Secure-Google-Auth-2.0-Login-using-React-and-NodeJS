/**
 * Models
 */
import { User } from "@/models/user";

/**
 * Types
 */
import type { IUser } from "@/models/user";
import type { Types } from "mongoose";

export const createUser = async (user: IUser) => {
  try {
    const newUser = await User.create(user);

    return newUser;
  } catch (err) {
    const reason = err instanceof Error ? err.message : String(err);
    console.log(`Error creating new user: ${reason}`);
  }
};
