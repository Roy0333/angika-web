import "server-only";

/**
 * MSG91 delivery for one-time login codes (SOP §7.1): SMS through a DLT-approved Flow template and email through
 * an MSG91 email template. Both templates must contain an "otp" variable (MSG91_OTP_VARIABLE to rename it).
 *
 * Environment (server-only, never NEXT_PUBLIC_):
 *   MSG91_AUTH_KEY            API key from the MSG91 dashboard
 *   MSG91_SMS_TEMPLATE_ID     Flow template ID for the SMS
 *   MSG91_EMAIL_TEMPLATE_ID   Email template ID
 *   MSG91_EMAIL_DOMAIN        Verified sending domain, e.g. mail.angika.in
 *   MSG91_EMAIL_FROM          Sender address on that domain, e.g. no-reply@mail.angika.in
 *
 * In development, when MSG91_AUTH_KEY is not set, codes are printed to the server console instead of being sent.
 */

const API = "https://control.msg91.com/api/v5";

type Channel = "SMS" | "EMAIL";

function config() {
  return {
    authKey: process.env.MSG91_AUTH_KEY,
    smsTemplateId: process.env.MSG91_SMS_TEMPLATE_ID,
    emailTemplateId: process.env.MSG91_EMAIL_TEMPLATE_ID,
    emailDomain: process.env.MSG91_EMAIL_DOMAIN,
    emailFrom: process.env.MSG91_EMAIL_FROM,
    otpVariable: process.env.MSG91_OTP_VARIABLE || "otp",
  };
}

async function post(path: string, authKey: string, body: unknown) {
  const res = await fetch(`${API}${path}`, {
    method: "POST",
    headers: { authkey: authKey, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    // Log the provider's answer server-side only; callers show a generic message.
    console.error(`[msg91] ${path} failed: ${res.status} ${await res.text().catch(() => "")}`);
    throw new Error("Could not send the code");
  }
}

/** Sends a code to an E.164 phone number (SMS) or a lowercase email address. */
export async function sendOtp(channel: Channel, identifier: string, code: string) {
  const c = config();

  if (!c.authKey) {
    if (process.env.NODE_ENV === "production") throw new Error("MSG91_AUTH_KEY is not set");
    console.info(`[msg91:dev] ${channel} code for ${identifier}: ${code}`);
    return;
  }

  if (channel === "SMS") {
    if (!c.smsTemplateId) throw new Error("MSG91_SMS_TEMPLATE_ID is not set");
    await post("/flow", c.authKey, {
      template_id: c.smsTemplateId,
      short_url: "0",
      // MSG91 wants the number with country code and no "+".
      recipients: [{ mobiles: identifier.replace(/^\+/, ""), [c.otpVariable]: code }],
    });
    return;
  }

  if (!c.emailTemplateId || !c.emailDomain || !c.emailFrom) {
    throw new Error("MSG91_EMAIL_TEMPLATE_ID, MSG91_EMAIL_DOMAIN and MSG91_EMAIL_FROM must be set");
  }
  await post("/email/send", c.authKey, {
    template_id: c.emailTemplateId,
    domain: c.emailDomain,
    from: { email: c.emailFrom, name: "Angika" },
    recipients: [{ to: [{ email: identifier }], variables: { [c.otpVariable]: code } }],
  });
}
