/*
|--------------------------------------------------------------------------
| Custom Options Context
|--------------------------------------------------------------------------
|
| Scoped state management for customizable options, following the same
| pattern as dealer-context.js. State is scoped by product SKU to support
| multi-product scenarios and ensure isolation.
|
| State shape per scope:
|   {
|     definitions: InputOption[],      // Option definitions from Catalog Service
|     values:      { [uid]: string },  // Current user-entered values
|     errors:      { [uid]: string },  // Validation error messages
|   }
|
*/

const state = {};

// ── Internal helpers ────────────────────────────────────────────────

function ensureScope(skuScope) {
  if (!state[skuScope]) {
    state[skuScope] = {
      definitions: [],
      values: {},
      errors: {},
    };
  }
  return state[skuScope];
}

// ── Definitions ─────────────────────────────────────────────────────

/**
 * Store the fetched input option definitions for a given scope.
 * @param {string} skuScope - Product SKU scope
 * @param {Array} options - Array of normalized InputOption objects
 */
export function storeDefinitions(skuScope, options) {
  const s = ensureScope(skuScope);
  s.definitions = options || [];
}

/**
 * Get the stored option definitions for a scope.
 * @param {string} skuScope
 * @returns {Array} Option definitions
 */
export function getDefinitions(skuScope) {
  return state[skuScope]?.definitions || [];
}

// ── Values ──────────────────────────────────────────────────────────

/**
 * Set a single option value.
 * Also clears any existing error for that option.
 * @param {string} skuScope
 * @param {string} uid - Option ID (maps to entered_options uid)
 * @param {string} value - The user-entered value
 */
export function setOptionValue(skuScope, uid, value) {
  const s = ensureScope(skuScope);
  s.values[uid] = value;
  // Clear error on value change
  delete s.errors[uid];
}

/**
 * Get all entered option values as an array suitable for the cart payload.
 * Only includes options that have non-empty values.
 *
 * @param {string} skuScope
 * @returns {Array<{uid: string, value: string}>}
 */
export function getEnteredOptions(skuScope) {
  const s = state[skuScope];
  if (!s) return [];

  return Object.entries(s.values)
    .filter(([, value]) => value !== '' && value !== undefined && value !== null)
    .map(([uid, value]) => ({ uid, value: String(value) }));
}

/**
 * Get the raw values map (for UI state restoration).
 * @param {string} skuScope
 * @returns {Object<string, string>}
 */
export function getOptionValues(skuScope) {
  return state[skuScope]?.values || {};
}

// ── Validation ──────────────────────────────────────────────────────

/**
 * Validate all custom options for the given scope.
 * Sets error messages on the state and returns overall validity.
 *
 * @param {string} skuScope
 * @returns {{ valid: boolean, errors: Object<string, string> }}
 */
export function validateOptions(skuScope) {
  const s = state[skuScope];
  if (!s || !s.definitions.length) return { valid: true, errors: {} };

  const errors = {};

  s.definitions.forEach((opt) => {
    const value = s.values[opt.id];
    const isEmpty = value === undefined || value === null || value === '';

    // Required check
    if (opt.required && isEmpty) {
      errors[opt.id] = `${opt.title} is required`;
      return;
    }

    // Skip further validation if empty and not required
    if (isEmpty) return;

    // Range validation (min/max length for text fields)
    if (opt.range) {
      if (opt.range.min && String(value).length < opt.range.min) {
        errors[opt.id] = `${opt.title} must be at least ${opt.range.min} characters`;
      }
      if (opt.range.max && String(value).length > opt.range.max) {
        errors[opt.id] = `${opt.title} must be at most ${opt.range.max} characters`;
      }
    }
  });

  s.errors = errors;
  return { valid: Object.keys(errors).length === 0, errors };
}

/**
 * Get current validation errors.
 * @param {string} skuScope
 * @returns {Object<string, string>}
 */
export function getErrors(skuScope) {
  return state[skuScope]?.errors || {};
}

// ── Reset ───────────────────────────────────────────────────────────

/**
 * Clear all state for a scope (used on navigation away, product change, etc.)
 * @param {string} skuScope
 */
export function clearScope(skuScope) {
  delete state[skuScope];
}

/**
 * Check if a scope has any custom options defined.
 * @param {string} skuScope
 * @returns {boolean}
 */
export function hasCustomOptions(skuScope) {
  return (state[skuScope]?.definitions?.length || 0) > 0;
}
