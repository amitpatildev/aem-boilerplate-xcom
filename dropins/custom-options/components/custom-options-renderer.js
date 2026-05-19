import { setOptionValue } from '../context/custom-options-context.js';

/*
|--------------------------------------------------------------------------
| Custom Options Renderer
|--------------------------------------------------------------------------
|
| Vanilla JS component that renders appropriate UI controls for each
| customizable option type. This follows the same pattern as
| dealer-cta.js and dealer-drawer.js — pure DOM creation, no Preact
| dependency, fully upgrade-safe.
|
| Supported option types:
|   - text      → <input type="text">
|   - textarea  → <textarea>
|   - dropdown  → <select>
|   - date      → <input type="date">
|   - datetime  → <input type="datetime-local">
|   - time      → <input type="time">
|   - file      → <input type="file"> (Phase 2 for actual upload logic)
|   - radio     → <fieldset> with <input type="radio">
|   - checkbox  → <fieldset> with <input type="checkbox">
|
*/

/**
 * Renders all custom option fields into the given container.
 *
 * @param {HTMLElement} container - The DOM element to render into
 * @param {Array} options - Normalized input option definitions
 * @param {string} skuScope - Product SKU scope for state management
 * @param {Object} [currentValues={}] - Pre-filled values (for edit mode)
 */
export function renderCustomOptions(container, options, skuScope, currentValues = {}) {
  container.innerHTML = '';

  if (!options || options.length === 0) return;

  const wrapper = document.createElement('div');
  wrapper.classList.add('custom-options');

  const heading = document.createElement('h3');
  heading.classList.add('custom-options__heading');
  heading.textContent = 'Customize Your Product';
  wrapper.appendChild(heading);

  options.forEach((opt) => {
    const fieldGroup = createFieldGroup(opt, skuScope, currentValues[opt.id]);
    wrapper.appendChild(fieldGroup);
  });

  container.appendChild(wrapper);
}

/**
 * Creates a field group (label + input + error) for a single option.
 */
function createFieldGroup(option, skuScope, initialValue) {
  const group = document.createElement('div');
  group.classList.add('custom-options__field-group');
  group.dataset.optionId = option.id;

  // Label
  const label = document.createElement('label');
  label.classList.add('custom-options__label');
  label.setAttribute('for', `custom-opt-${option.id}`);
  label.innerHTML = option.title;
  if (option.required) {
    const requiredMark = document.createElement('span');
    requiredMark.classList.add('custom-options__required');
    requiredMark.textContent = ' *';
    requiredMark.setAttribute('aria-label', 'required');
    label.appendChild(requiredMark);
  }
  group.appendChild(label);

  // Input control
  const control = createControl(option, skuScope, initialValue);
  group.appendChild(control);

  // Error message container
  const errorEl = document.createElement('div');
  errorEl.classList.add('custom-options__error');
  errorEl.id = `custom-opt-error-${option.id}`;
  errorEl.setAttribute('role', 'alert');
  errorEl.setAttribute('aria-live', 'polite');
  group.appendChild(errorEl);

  return group;
}

/**
 * Creates the appropriate input control based on option type.
 */
function createControl(option, skuScope, initialValue) {
  switch (option.type) {
    case 'text':
      return createTextInput(option, skuScope, initialValue);
    case 'textarea':
      return createTextarea(option, skuScope, initialValue);
    case 'dropdown':
      return createDropdown(option, skuScope, initialValue);
    case 'date':
      return createDateInput(option, skuScope, initialValue, 'date');
    case 'datetime':
      return createDateInput(option, skuScope, initialValue, 'datetime-local');
    case 'time':
      return createDateInput(option, skuScope, initialValue, 'time');
    case 'file':
      return createFileInput(option, skuScope);
    case 'radio':
      return createRadioGroup(option, skuScope, initialValue);
    case 'checkbox':
      return createCheckboxGroup(option, skuScope, initialValue);
    default:
      return createTextInput(option, skuScope, initialValue);
  }
}

// ── Control Factories ───────────────────────────────────────────────

function createTextInput(option, skuScope, initialValue) {
  const input = document.createElement('input');
  input.type = 'text';
  input.id = `custom-opt-${option.id}`;
  input.name = option.id;
  input.classList.add('custom-options__input', 'custom-options__input--text');
  input.placeholder = option.title;
  if (option.required) input.required = true;
  if (option.range?.max) input.maxLength = option.range.max;
  if (initialValue) input.value = initialValue;

  input.addEventListener('input', () => {
    setOptionValue(skuScope, option.id, input.value);
    clearFieldError(option.id);
  });

  return input;
}

function createTextarea(option, skuScope, initialValue) {
  const textarea = document.createElement('textarea');
  textarea.id = `custom-opt-${option.id}`;
  textarea.name = option.id;
  textarea.classList.add('custom-options__input', 'custom-options__input--textarea');
  textarea.placeholder = option.title;
  textarea.rows = 3;
  if (option.required) textarea.required = true;
  if (option.range?.max) textarea.maxLength = option.range.max;
  if (initialValue) textarea.value = initialValue;

  textarea.addEventListener('input', () => {
    setOptionValue(skuScope, option.id, textarea.value);
    clearFieldError(option.id);
  });

  return textarea;
}

function createDropdown(option, skuScope, initialValue) {
  const select = document.createElement('select');
  select.id = `custom-opt-${option.id}`;
  select.name = option.id;
  select.classList.add('custom-options__input', 'custom-options__input--select');
  if (option.required) select.required = true;

  // Default placeholder option
  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = `-- Select ${option.title} --`;
  placeholder.disabled = true;
  placeholder.selected = !initialValue;
  select.appendChild(placeholder);

  // Populate values if available
  if (option.values && Array.isArray(option.values)) {
    option.values.forEach((val) => {
      const optEl = document.createElement('option');
      optEl.value = val.id || val.title;
      optEl.textContent = val.title;
      if (initialValue && (initialValue === val.id || initialValue === val.title)) {
        optEl.selected = true;
      }
      select.appendChild(optEl);
    });
  }

  select.addEventListener('change', () => {
    setOptionValue(skuScope, option.id, select.value);
    clearFieldError(option.id);
  });

  return select;
}

function createDateInput(option, skuScope, initialValue, inputType) {
  const input = document.createElement('input');
  input.type = inputType;
  input.id = `custom-opt-${option.id}`;
  input.name = option.id;
  input.classList.add('custom-options__input', `custom-options__input--${inputType}`);
  if (option.required) input.required = true;
  if (initialValue) input.value = initialValue;

  input.addEventListener('change', () => {
    setOptionValue(skuScope, option.id, input.value);
    clearFieldError(option.id);
  });

  return input;
}

function createFileInput(option, skuScope) {
  const wrapper = document.createElement('div');
  wrapper.classList.add('custom-options__file-wrapper');

  const input = document.createElement('input');
  input.type = 'file';
  input.id = `custom-opt-${option.id}`;
  input.name = option.id;
  input.classList.add('custom-options__input', 'custom-options__input--file');
  if (option.required) input.required = true;

  const helpText = document.createElement('span');
  helpText.classList.add('custom-options__help');
  helpText.textContent = 'File upload requires additional backend configuration.';

  input.addEventListener('change', () => {
    // Phase 2: Implement actual file upload via REST API
    // For now, store the filename as a placeholder
    const fileName = input.files?.[0]?.name || '';
    setOptionValue(skuScope, option.id, fileName);
    clearFieldError(option.id);
    console.warn(
      '[CustomOptions] File upload is Phase 2. '
      + 'File selected but not uploaded to server yet:',
      fileName,
    );
  });

  wrapper.appendChild(input);
  wrapper.appendChild(helpText);
  return wrapper;
}

function createRadioGroup(option, skuScope, initialValue) {
  const fieldset = document.createElement('fieldset');
  fieldset.classList.add('custom-options__fieldset');

  if (option.values && Array.isArray(option.values)) {
    option.values.forEach((val) => {
      const radioWrapper = document.createElement('div');
      radioWrapper.classList.add('custom-options__radio-item');

      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = `custom-opt-${option.id}`;
      radio.id = `custom-opt-${option.id}-${val.id || val.title}`;
      radio.value = val.id || val.title;
      if (initialValue === radio.value) radio.checked = true;

      const radioLabel = document.createElement('label');
      radioLabel.setAttribute('for', radio.id);
      radioLabel.textContent = val.title;

      radio.addEventListener('change', () => {
        setOptionValue(skuScope, option.id, radio.value);
        clearFieldError(option.id);
      });

      radioWrapper.appendChild(radio);
      radioWrapper.appendChild(radioLabel);
      fieldset.appendChild(radioWrapper);
    });
  }

  return fieldset;
}

function createCheckboxGroup(option, skuScope, initialValue) {
  const fieldset = document.createElement('fieldset');
  fieldset.classList.add('custom-options__fieldset');

  // Track selected checkboxes
  const selectedValues = new Set(initialValue ? initialValue.split(',') : []);

  if (option.values && Array.isArray(option.values)) {
    option.values.forEach((val) => {
      const checkWrapper = document.createElement('div');
      checkWrapper.classList.add('custom-options__checkbox-item');

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.name = `custom-opt-${option.id}`;
      checkbox.id = `custom-opt-${option.id}-${val.id || val.title}`;
      checkbox.value = val.id || val.title;
      if (selectedValues.has(checkbox.value)) checkbox.checked = true;

      const checkLabel = document.createElement('label');
      checkLabel.setAttribute('for', checkbox.id);
      checkLabel.textContent = val.title;

      checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
          selectedValues.add(checkbox.value);
        } else {
          selectedValues.delete(checkbox.value);
        }
        setOptionValue(skuScope, option.id, [...selectedValues].join(','));
        clearFieldError(option.id);
      });

      checkWrapper.appendChild(checkbox);
      checkWrapper.appendChild(checkLabel);
      fieldset.appendChild(checkWrapper);
    });
  }

  return fieldset;
}

// ── Error Display ───────────────────────────────────────────────────

/**
 * Displays validation errors on the rendered option fields.
 * @param {Object<string, string>} errors - Map of option ID to error message
 */
export function showFieldErrors(errors) {
  // First clear all existing errors
  document.querySelectorAll('.custom-options__error').forEach((el) => {
    el.textContent = '';
    el.classList.remove('custom-options__error--visible');
  });

  document.querySelectorAll('.custom-options__field-group').forEach((group) => {
    group.classList.remove('custom-options__field-group--error');
  });

  // Then set new errors
  Object.entries(errors).forEach(([optionId, message]) => {
    const errorEl = document.getElementById(`custom-opt-error-${optionId}`);
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add('custom-options__error--visible');
    }

    const group = document.querySelector(`[data-option-id="${optionId}"]`);
    if (group) {
      group.classList.add('custom-options__field-group--error');
    }
  });
}

/**
 * Clears the error for a single field.
 */
function clearFieldError(optionId) {
  const errorEl = document.getElementById(`custom-opt-error-${optionId}`);
  if (errorEl) {
    errorEl.textContent = '';
    errorEl.classList.remove('custom-options__error--visible');
  }

  const group = document.querySelector(`[data-option-id="${optionId}"]`);
  if (group) {
    group.classList.remove('custom-options__field-group--error');
  }
}
