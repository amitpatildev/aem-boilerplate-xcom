/*
|--------------------------------------------------------------------------
| Custom Options Dropin — Public API
|--------------------------------------------------------------------------
|
| Barrel export for the custom-options dropin module.
| Consumers (e.g., product-details.js block) import from here.
|
*/

// Service — GraphQL data fetching
export { fetchInputOptions } from './services/custom-options-service.js';

// Context — Scoped state management
export {
  storeDefinitions,
  getDefinitions,
  setOptionValue,
  getEnteredOptions,
  getOptionValues,
  validateOptions,
  getErrors,
  clearScope,
  hasCustomOptions,
} from './context/custom-options-context.js';

// Components — UI rendering
export {
  renderCustomOptions,
  showFieldErrors,
} from './components/custom-options-renderer.js';
