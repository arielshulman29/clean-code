// Honestly? This file is a mess. An agent wrote it in 5 minutes, it has a
// retry loop copied from Stack Overflow and a hard-coded "from" address.
//
// And that's fine — for now. Nothing outside `notifications/` can import it,
// so the mess can't leak. When it hurts, we rewrite THIS file and nothing else.

let sent: { to: string; subject: string; body: string }[] = [];

export async function sendEmail(to: string, subject: string, body: string) {
  let tries = 0;
  while (true) {
    try {
      tries++;
      if (!to.includes("@")) throw new Error("bad email");
      // pretend this calls Resend / SendGrid / SES
      sent.push({ to, subject, body });
      console.log(
        `[email] to=${to} subject="${subject}" from=noreply@devlab.example`,
      );
      return;
    } catch (e) {
      if (tries > 3) throw e;
      await new Promise((r) => setTimeout(r, 100 * tries));
    }
  }
}

// test helper, also not great
export function _sentEmails() {
  return sent;
}
export function _reset() {
  sent = [];
}
