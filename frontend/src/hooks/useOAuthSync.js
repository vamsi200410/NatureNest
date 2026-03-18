import { useEffect, useRef } from 'react';
import axios from 'axios';
import { insforge } from '../lib/insforge';
import { useStore } from '../store/useStore';

/**
 * After an OAuth redirect (e.g. Google Sign-In via InsForge),
 * this hook detects the active InsForge session and syncs the user
 * into our local SQLite database, then stores the local JWT.
 */
export function useOAuthSync() {
    const { login, user } = useStore();
    const synced = useRef(false);

    useEffect(() => {
        // Only run once and only if not already logged into local app
        if (synced.current || user) return;
        synced.current = true;

        const syncOAuthUser = async () => {
            try {
                const { data, error } = await insforge.auth.getCurrentSession();
                if (error || !data?.session) return;

                const { user: insforgeUser } = data.session;

                // Sync to our local SQLite backend
                const res = await axios.post(`${import.meta.env.VITE_API_URL}/auth/oauth-sync`, {
                    name: insforgeUser.profile?.name || insforgeUser.email.split('@')[0],
                    email: insforgeUser.email,
                    provider: insforgeUser.providers?.[0] || 'google',
                });

                if (res.data.success) {
                    login(res.data.user, res.data.token);
                }
            } catch (err) {
                // Silently fail — user may not have done OAuth
                console.log('[OAuth Sync] No InsForge OAuth session to sync.');
            }
        };

        syncOAuthUser();
    }, []);
}
