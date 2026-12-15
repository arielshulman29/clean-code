// Activities = the steps that touch the outside world (email, DB, APIs).
// They can fail. Temporal retries them for you, with the policy set in the workflow.

export async function sendWelcomeEmail(email: string): Promise<void> {
  if (Math.random() < 0.5) throw new Error("email provider timeout"); // flaky on purpose
  console.log(`📧 welcome email → ${email}`);
}

export async function sendProfileReminder(email: string): Promise<void> {
  console.log(`📧 "finish your profile" reminder → ${email}`);
}

export async function markOnboardingDone(userId: string): Promise<void> {
  console.log(`✅ onboarding done for ${userId}`);
}
