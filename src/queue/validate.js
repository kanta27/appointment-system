// Input checks for registration. Returns { value } on success or { errors } keyed by field.
const NAME_RE = /^[A-Za-z][A-Za-z .]{1,49}$/;
const MOBILE_RE = /^[6-9]\d{9}$/;

export function validatePatient(body = {}) {
  const patientName = String(body.patientName ?? "").trim().replace(/\s+/g, " ");
  const mobile = String(body.mobile ?? "").trim();
  const errors = {};

  if (patientName.length < 2 || patientName.length > 50) {
    errors.patientName = "Name must be 2 to 50 characters.";
  } else if (!NAME_RE.test(patientName)) {
    errors.patientName = "Use letters, spaces and dots only.";
  }
  if (!MOBILE_RE.test(mobile)) {
    errors.mobile = "Enter a 10-digit mobile number starting with 6, 7, 8 or 9.";
  }

  return Object.keys(errors).length ? { errors } : { value: { patientName, mobile } };
}
