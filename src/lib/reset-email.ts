export const RESET_LINK_MINUTES = 60;

export function resetPasswordEmail(params: { brandName: string; url: string }) {
  return {
    subject: `Reset your ${params.brandName} password`,
    text: [
      `Someone asked to reset the password for your ${params.brandName} account.`,
      "",
      "To choose a new password, open this link:",
      params.url,
      "",
      `The link works once and expires in ${RESET_LINK_MINUTES} minutes.`,
      "If you didn't ask for this, ignore this email. Your password stays the same.",
    ].join("\n"),
  };
}
