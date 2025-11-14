// +page.server.ts
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
    if (!params) {
        throw error(404, 'ID is required'); // <-- gọi +error.svelte
    }
    return { id: params};
};
