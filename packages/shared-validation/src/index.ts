export interface ValidationResult {
  ok: boolean;
  errors: string[];
}

export const phoneNumberPattern = /^(\+255|0)?[67][0-9]{8}$/;
export const invitationCodePattern = /^[A-Z0-9]{6}$/;

export function validateTanzaniaPhoneNumber(value: string): ValidationResult {
  return phoneNumberPattern.test(value.trim())
    ? { ok: true, errors: [] }
    : { ok: false, errors: ["Phone number should be a valid Tanzania mobile number."] };
}

export function validateInvitationCode(value: string): ValidationResult {
  return invitationCodePattern.test(value.trim().toUpperCase())
    ? { ok: true, errors: [] }
    : { ok: false, errors: ["Invitation code should be 6 letters or numbers."] };
}

export function validateRequiredText(value: string, fieldName: string): ValidationResult {
  return value.trim().length > 0
    ? { ok: true, errors: [] }
    : { ok: false, errors: [`${fieldName} is required.`] };
}

