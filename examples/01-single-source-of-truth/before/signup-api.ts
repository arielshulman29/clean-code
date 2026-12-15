// Server: the API checks the same password again, with a different rule.
// A 7-character password passes the form and fails the API.
export function validatePasswordOnServer(password: string): string | null {
  if (password.length < 8) return "Password too short";
  return null;
}
