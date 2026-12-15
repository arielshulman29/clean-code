// Client: the React form checks the password before sending it.
export function validatePasswordOnClient(password: string): string | null {
  if (password.length < 6) return "Password must be at least 6 characters";
  return null;
}
