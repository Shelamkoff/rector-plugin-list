import type {} from './locale/keys.js'
/**
 * Create the immutable List v2 definition with stable item identities.
 * @param {{injectStyles?: boolean, css?: string}} [config]
 * @returns {BlockPluginDefinition<ListData>}
 */
export function createListPlugin(config?: {
    injectStyles?: boolean;
    css?: string;
}): BlockPluginDefinition<ListData>;
import type { ListData } from '@shelamkoff/rector-model/shared/blockDataTypes.js';
import type { BlockPluginDefinition } from '@shelamkoff/rector-model/plugin-kit/types.js';
