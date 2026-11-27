/**
 * The View of one web address (server/lib/view.ts), for the page being built. Used at build time only: the static
 * site has no server, and each page carries its own data.
 */
import { viewFor } from '../lib/view';

export default defineEventHandler((event) => viewFor(String(getQuery(event).address ?? '/')));
