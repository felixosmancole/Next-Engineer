export function checkRole(user: { role?: string } | null | undefined, role: string) {
  return user?.role === role;
}
