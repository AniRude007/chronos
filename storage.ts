import { type Entry, type InsertEntry } from "@shared/schema";

export interface IStorage {
  getUser(id: string): Promise<any>;
}

export class MemStorage implements IStorage {
  private users: Map<string, any>;

  constructor() {
    this.users = new Map();
  }

  async getUser(id: string): Promise<any> {
    return this.users.get(id);
  }
}

export const storage = new MemStorage();
