import type {PageServerLoad} from './$types';
import {redirect} from '@sveltejs/kit';
import {env} from '$env/dynamic/public';

export const load: PageServerLoad = async () => {
    return redirect(301, env.PUBLIC_REDIRECT_URL);
}

