/**
 * Validation utilities for profile fields
 *
 * @module utils/validators
 */

import { requiredFields } from '../data/defaultProfile';

/**
 * Check if value is not empty
 * @param {*} value - Value to check
 * @returns {boolean} - True if value is present and not empty
 */
export function required(value) {
  if (value === null || value === undefined) return false;
  if (typeof value === 'string') return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === 'object') return Object.keys(value).length > 0;
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === 'object') return Object.keys(value).length > 0;
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === 'object') return Object.keys(value).length > 0;
  return true;
}

/**
 * Validate email format
 * @param {string} value - Email to validate
 * @returns {boolean} - True if valid email format
 */
export function email(value) {
  if (!value || typeof value !== 'string') return false;
  // RFC 5322 simplified regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(value.trim());
}

/**
 * Validate GitHub username format
 * GitHub usernames can contain alphanumeric characters and hyphens,
 * cannot start or end with hyphen, max 39 characters
 * @param {string} value - Username to validate
 * @returns {boolean} - True if valid GitHub username
 */
export function githubUsername(value) {
  if (!value || typeof value !== 'string') return false;
  const trimmed = value.trim();
  // GitHub username rules: alphanumeric and hyphens, no consecutive hyphens,
  // cannot start/end with hyphen, 1-39 chars
  const githubRegex = /^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/;
  return githubRegex.test(trimmed);
}

/**
 * Validate port number (1024-65535 for user ports)
 * @param {string|number} value - Port to validate
 * @returns {boolean} - True if valid port in range 1024-65535
 */
export function port(value) {
  if (value === null || value === undefined || value === '') return false;
  let portNum;
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (trimmed === '') return false;
    portNum = parseInt(trimmed, 10);
  } else {
    portNum = value;
  }
  if (isNaN(portNum)) return false;
  return portNum >= 1024 && portNum <= 65535;
}

/**
 * Validate AWS region format (e.g., us-east-1, eu-west-2)
 * @param {string} value - Region to validate
 * @returns {boolean} - True if valid AWS region format
 */
export function awsRegion(value) {
  if (!value || typeof value !== 'string') return false;
  // AWS region format: region code (2-3 letters), location descriptor, and numeric suffix (e.g., us-east-1, aps-south-1)
  const regionRegex = /^[a-z]{2,3}-[a-z]+-\d{1,2}$/;
  return regionRegex.test(value.trim());
}

/**
 * Validate URL format
 * @param {string} value - URL to validate
 * @returns {boolean} - True if valid URL
 */
export function url(value) {
  if (!value || typeof value !== 'string') return false;
  try {
    new URL(value.trim());
    return true;
  } catch {
    return false;
  }
}

/**
 * Validate Windows path format
 * @param {string} value - Path to validate
 * @returns {boolean} - True if valid Windows path
 */
export function windowsPath(value) {
  if (!value || typeof value !== 'string') return false;
  // Windows path: drive letter followed by colon and backslash
  const pathRegex = /^[A-Za-z]:\\[^<>:"|?*]*$/;
  return pathRegex.test(value.trim());
}

/**
 * Validate Unix/WSL path format
 * @param {string} value - Path to validate
 * @returns {boolean} - True if valid Unix path
 */
export function unixPath(value) {
  if (!value || typeof value !== 'string') return false;
  // Unix path: starts with / or ~
  const pathRegex = /^[~/][^<>:"|?*]*$/;
  return pathRegex.test(value.trim());
}

/**
 * Field-specific validation rules
 */
const fieldValidators = {
  name: { validator: required, message: 'Nome é obrigatório' },
  email: { validator: email, message: 'Email inválido' },
  githubUsername: { validator: githubUsername, message: 'Username GitHub inválido' },
  postgresPort: { validator: port, message: 'Porta deve estar entre 1024 e 65535' },
  neo4jPort: { validator: port, message: 'Porta deve estar entre 1024 e 65535' },
  redisPort: { validator: port, message: 'Porta deve estar entre 1024 e 65535' },
  lmStudioPort: { validator: port, message: 'Porta deve estar entre 1024 e 65535' },
  awsRegion: { validator: awsRegion, message: 'Região AWS inválida (ex: us-east-1)' },
  gcpRegion: { validator: awsRegion, message: 'Região GCP inválida (ex: us-central1)' },
  azureRegion: { validator: required, message: 'Região Azure é obrigatória' },
  ollamaHost: { validator: url, message: 'URL inválida' },
  projectsPath: { validator: windowsPath, message: 'Caminho Windows inválido' },
  wslProjectsPath: { validator: unixPath, message: 'Caminho Unix inválido' },
};

/**
 * Validate an entire profile object
 * Checks required fields and field-specific validation rules
 *
 * @param {Object} profile - Profile object to validate
 * @returns {{ isValid: boolean, errors: Object.<string, string> }} - Validation result
 */
export function validateProfile(profile) {
  const errors = {};

  if (!profile || typeof profile !== 'object') {
    return { isValid: false, errors: { _form: 'Perfil inválido' } };
  }

  // Check required fields
  for (const field of requiredFields) {
    if (!required(profile[field])) {
      const validator = fieldValidators[field];
      errors[field] = validator?.message || `${field} é obrigatório`;
    }
  }

  // Apply field-specific validators for fields with values
  for (const [field, { validator, message }] of Object.entries(fieldValidators)) {
    // Skip if already has an error (e.g. from required-field check)
    if (errors[field]) continue;

    const value = profile[field];

    // Only validate when a value is present, regardless of whether the field is required
    if (value && !validator(value)) {
      errors[field] = message;
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}

/**
 * Validate a single field
 *
 * @param {string} field - Field name
 * @param {*} value - Field value
 * @returns {{ isValid: boolean, error: string|null }} - Validation result
 */
export function validateField(field, value) {
  const config = fieldValidators[field];

  // If field is required and empty
  if (requiredFields.includes(field) && !required(value)) {
    return {
      isValid: false,
      error: config?.message || `${field} é obrigatório`
    };
  }

  // If has specific validator and value is present
  if (config && value) {
    const isValid = config.validator(value);
    return {
      isValid,
      error: isValid ? null : config.message
    };
  }

  return { isValid: true, error: null };
}
