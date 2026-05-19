import { fetchGraphQl } from '@dropins/storefront-pdp/api.js';

/*
|--------------------------------------------------------------------------
| Custom Options Service
|--------------------------------------------------------------------------
|
| Fetches customizable options (inputOptions) from the SaaS Catalog Service.
|
| The Catalog Service exposes merchant-defined customizable options via the
| `inputOptions` field on `ProductView`. These are separate from configurable
| variant options (color, size, etc.) which come through `options`.
|
| inputOptions include:
|   - Text fields  (custom engraving, print text, etc.)
|   - Dropdowns    (fulfillment method, etc.)
|   - Date/Time    (appointment slots, etc.)
|   - File upload  (custom artwork, etc.)
|
| The UIDs returned here are the same UIDs expected by the Core Commerce
| GraphQL `addProductsToCart` mutation in `entered_options`.
|
*/

const INPUT_OPTIONS_QUERY = `
  query GET_PRODUCT_INPUT_OPTIONS($sku: String!) {
    products(skus: [$sku]) {
      sku
      inputOptions {
        id
        title
        required
        type
        range {
          ... on ProductViewInputOptionRange {
            from
            to
          }
        }
      }
    }
  }
`;

/**
 * Maps the raw Catalog Service inputOption type strings to
 * normalized field types for the renderer.
 *
 * Catalog Service types (observed):
 *   - "field"         → text input
 *   - "area"          → textarea
 *   - "drop_down"     → select dropdown
 *   - "radio"         → radio group
 *   - "checkbox"      → checkbox group
 *   - "multiple"      → multi-select
 *   - "date"          → date picker
 *   - "date_time"     → datetime picker
 *   - "time"          → time picker
 *   - "file"          → file upload
 */
function normalizeOptionType(rawType) {
  const typeMap = {
    field: 'text',
    area: 'textarea',
    drop_down: 'dropdown',
    radio: 'radio',
    checkbox: 'checkbox',
    multiple: 'multiselect',
    date: 'date',
    date_time: 'datetime',
    time: 'time',
    file: 'file',
  };

  return typeMap[rawType] || rawType || 'text';
}

/**
 * Fetches customizable input options for a product from the Catalog Service.
 *
 * @param {string} sku - The product SKU.
 * @returns {Promise<Array<{
 *   id: string,
 *   title: string,
 *   required: boolean,
 *   type: string,
 *   range: { min?: number, max?: number } | null,
 *   values?: Array<{ id: string, title: string }>
 * }> | null>} Normalized input options, or null if none exist.
 */
export async function fetchInputOptions(sku) {
  if (!sku) return null;

  try {
    const { data } = await fetchGraphQl(INPUT_OPTIONS_QUERY, {
      method: 'GET',
      variables: { sku },
    });

    const product = data?.products?.[0];
    if (!product?.inputOptions?.length) return null;

    return product.inputOptions.map((opt) => ({
      id: opt.id,
      title: opt.title,
      required: opt.required ?? false,
      type: normalizeOptionType(opt.type),
      range: opt.range ? { min: opt.range.from, max: opt.range.to } : null,
      // Values for dropdown/radio/checkbox come from the range or
      // as a separate structure depending on Catalog Service version.
      // We also try to handle them via a supplementary query if needed.
      values: opt.values || null,
    }));
  } catch (error) {
    console.error('[CustomOptions] Failed to fetch input options:', error);
    return null;
  }
}

/**
 * Supplementary query to fetch dropdown/radio/checkbox option values
 * from the Core Commerce GraphQL endpoint if the Catalog Service
 * doesn't return them.
 *
 * NOTE: This requires the core commerce endpoint to be accessible.
 * For Phase 1, if the Catalog Service returns values, this is not needed.
 * This is a forward-compatible extension point.
 */
export async function fetchInputOptionValues(/* sku, optionId */) {
  // Phase 2: Implement if Catalog Service doesn't return dropdown values
  console.debug('[CustomOptions] fetchInputOptionValues: Not yet implemented');
  return null;
}
