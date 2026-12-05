export type ContactFields = { name: string; email: string; subject: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

export function validateContact(value: unknown): { fields: ContactFields; errors: ContactErrors } {
  const source = value && typeof value === "object" ? value as Record<string, unknown> : {};
  const read = (key: string) => typeof source[key] === "string" ? source[key].trim() : "";
  const fields = { name: read("name"), email: read("email"), subject: read("subject"), message: read("message") };
  const errors: ContactErrors = {};
  if (fields.name.length < 2 || fields.name.length > 100 || /[\r\n\x00-\x1f]/.test(fields.name)) errors.name = "Enter your full name (2–100 characters).";
  if (fields.email.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(fields.email)) errors.email = "Enter a valid email address.";
  if (fields.subject.length > 160 || /[\r\n\x00-\x1f]/.test(fields.subject)) errors.subject = "Use a single line of up to 160 characters.";
  if (fields.message.length < 10 || fields.message.length > 5000 || fields.message.includes("\0")) errors.message = "Write a message of 10–5,000 characters.";
  return { fields, errors };
}
