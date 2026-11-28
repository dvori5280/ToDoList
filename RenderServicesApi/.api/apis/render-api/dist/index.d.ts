import SDK from './sdk.js';
import './types.js';
import '@readme/api-core/types';
import '@readme/api-core';

/**
 * Render Public API
 *
 * Manage everything about your Render services
 *
 * @author Render API <support@render.com>
 * @see {@link https://community.render.com}
 */
declare const createSDK: SDK;

export { createSDK as default };
