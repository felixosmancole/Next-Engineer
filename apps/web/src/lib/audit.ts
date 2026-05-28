export function logAction(userId: string, action: string) {
  console.log(`[AUDIT] ${userId}: ${action}`);
}
