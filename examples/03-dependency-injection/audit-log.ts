import { db } from "./db";

// What the app needs from an audit log. Like UserRepository: an interface.
export interface AuditLog {
  record(action: string, userId: string): Promise<void>;
}

export class PostgresAuditLog implements AuditLog {
  async record(action: string, userId: string) {
    await db.query("INSERT INTO audit_log (action, user_id) VALUES ($1, $2)", [
      action,
      userId,
    ]);
  }
}

export class InMemoryAuditLog implements AuditLog {
  entries: { action: string; userId: string }[] = [];

  async record(action: string, userId: string) {
    this.entries.push({ action, userId });
  }
}
