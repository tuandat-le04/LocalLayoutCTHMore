const PHONE_REGEX = /^[0-9+\s\-().]{9,18}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactFields(data, isEN = false, { requireEmail = false, requireMessage = false } = {}) {
  const errors = {};

  if (!data.fullName || !data.fullName.trim()) {
    errors.fullName = isEN ? 'Please enter your full name.' : 'Vui lòng nhập họ và tên.';
  } else if (data.fullName.trim().length > 100) {
    errors.fullName = isEN ? 'Full name must be 100 characters or fewer.' : 'Họ và tên tối đa 100 ký tự.';
  }

  if (!data.phone || !data.phone.trim()) {
    errors.phone = isEN ? 'Please enter your phone number.' : 'Vui lòng nhập số điện thoại liên hệ.';
  } else if (!PHONE_REGEX.test(data.phone.trim())) {
    errors.phone = isEN
      ? 'Please enter a valid phone number (9–15 digits).'
      : 'Số điện thoại không hợp lệ (9–15 chữ số).';
  }

  const emailValue = (data.email || '').trim();
  if (requireEmail && !emailValue) {
    errors.email = isEN ? 'Please enter your email address.' : 'Vui lòng nhập địa chỉ email.';
  } else if (emailValue && !EMAIL_REGEX.test(emailValue)) {
    errors.email = isEN ? 'Please enter a valid email address.' : 'Địa chỉ email không hợp lệ.';
  }

  const messageValue = (data.message ?? data.note ?? '').trim();
  if (requireMessage && !messageValue) {
    errors.message = isEN ? 'Please enter your inquiry details.' : 'Vui lòng nhập nội dung cần tư vấn.';
  }

  return errors;
}

export async function submitContactLead(payload) {
  const apiBase = (import.meta?.env?.VITE_API_URL || '').replace(/\/$/, '');
  const endpoint = `${apiBase}/api/v1/contact`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      const data = await response.json().catch(() => ({}));
      return { ok: true, data };
    }

    // If no external VITE_API_URL is configured and static hosting returns 404/405 for /api/v1/contact,
    // allow static demo mode to succeed instead of blocking user inquiry.
    if (!apiBase && (response.status === 404 || response.status === 405)) {
      return { ok: true, simulated: true };
    }

    const errData = await response.json().catch(() => ({}));
    return {
      ok: false,
      error: errData?.message || `Request failed (${response.status})`,
    };
  } catch (err) {
    if (!apiBase) {
      return { ok: true, simulated: true };
    }
    return {
      ok: false,
      error: err?.message || 'Network error',
    };
  }
}
