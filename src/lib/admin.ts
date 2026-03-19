const defaultAdmins = [
  "chair@eestec-sa.ba",
  "it@eestec-sa.ba",
  "pr@eestec-sa.ba",
];

export const ADMIN_EMAILS = (
  process.env.ADMIN_EMAIL_ALLOWLIST ?? defaultAdmins.join(",")
)
  .split(",")
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

export const isAdminEmail = (email?: string | null) => {
  if (!email) return false;
  return ADMIN_EMAILS.includes(email.toLowerCase());
};
