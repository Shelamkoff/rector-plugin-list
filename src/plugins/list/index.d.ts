import type {} from './locale/keys.js'
/**
 * Create the immutable List v2 definition with stable item identities.
 * @param {{injectStyles?: boolean, css?: string}} [config]
 * @returns {import('../../plugin-kit/types.js').BlockPluginDefinition<{style:'ordered'|'unordered',items:Array<{id:string,text:string}>}>}
 */
export function createListPlugin(config?: {
    injectStyles?: boolean;
    css?: string;
}): import("@shelamkoff/rector-model/plugin-kit/types.js").BlockPluginDefinition<{
    style: "ordered" | "unordered";
    items: Array<{
        id: string;
        text: string;
    }>;
}>;
