const config = require('../config');
const { findCampusById, findCampusByEmail } = require('../config/campuses');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const normalizeEmail = (value) => String(value || '').trim().toLowerCase();

const isValidEmail = (email) => email.length <= 254 && EMAIL_RE.test(email);

const matchesDomain = (email, domains) => {
  const domain = email.slice(email.lastIndexOf('@') + 1);
  return domains.some((d) => domain === d || domain.endsWith(`.${d}`));
};

/** True when the email's domain is an allowed campus domain or a subdomain of one. */
const isCampusEmail = (email, domains = config.allowedEmailDomains) => matchesDomain(email, domains);

/**
 * Resolves the campusId and checks whether the email matches that campus (or allowed domains).
 * Returns { ok, campusId, errorMessage }.
 */
const resolveRegistrationCampus = (requestedCampusId, email) => {
  const requested = typeof requestedCampusId === 'string' ? requestedCampusId.trim() : '';
  const campus = requested ? findCampusById(requested) : null;

  if (campus) {
    if (!matchesDomain(email, [campus.domain])) {
      return {
        ok: false,
        campusId: campus.id,
        errorMessage: `Please use your ${campus.name} email (@${campus.domain}).`,
      };
    }
    return { ok: true, campusId: campus.id };
  }

  if (requested && requested.startsWith('custom-')) {
    const emailDomain = email.slice(email.lastIndexOf('@') + 1);
    const consumerDomains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'icloud.com'];
    if (consumerDomains.includes(emailDomain)) {
      return {
        ok: false,
        campusId: requested,
        errorMessage: 'Please use your institutional college email address.',
      };
    }
    return { ok: true, campusId: requested };
  }

  if (!isCampusEmail(email)) {
    return {
      ok: false,
      campusId: config.campusId,
      errorMessage: `Please use a valid campus email (${config.allowedEmailDomains.slice(0, 4).map((d) => `@${d}`).join(', ')}…).`,
    };
  }

  const matched = findCampusByEmail(email);
  return { ok: true, campusId: matched ? matched.id : config.campusId };
};

/** Returns an error message, or null when the password is acceptable. */
const passwordProblem = (password) => {
  if (password.length < 8) return 'Password must be at least 8 characters long.';
  if (password.length > 72) return 'Password must be at most 72 characters long.';
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    return 'Password must contain at least one letter and one number.';
  }
  return null;
};

const escapeRegex = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

module.exports = {
  normalizeEmail,
  isValidEmail,
  isCampusEmail,
  resolveRegistrationCampus,
  passwordProblem,
  escapeRegex,
};
