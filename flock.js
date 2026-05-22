/**
 * Flock — local member & activity layer (v0.01)
 * Replace with API + Dynamic.xyz / Whop / Stripe when backend ships.
 */
window.MonkeFlock = (function () {
    const PROFILE_KEY = 'monke_flock_profile';
    const EVENTS_KEY = 'monke_flock_events';
    const WAITLIST_KEY = 'monke_waitlist';

    function read(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch {
            return fallback;
        }
    }

    function write(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    }

    function getProfile() {
        return read(PROFILE_KEY, null);
    }

    function saveProfile(partial) {
        const next = {
            id: getProfile()?.id || `monke_${Date.now()}`,
            email: '',
            handle: '',
            points: 0,
            digitalAssets: [],
            physicalAssets: [],
            purchaseHistory: [],
            connections: [],
            createdAt: getProfile()?.createdAt || new Date().toISOString(),
            ...getProfile(),
            ...partial,
            updatedAt: new Date().toISOString()
        };
        write(PROFILE_KEY, next);
        track('profile_updated', { fields: Object.keys(partial) });
        return next;
    }

    function track(name, payload = {}) {
        const events = read(EVENTS_KEY, []);
        events.push({
            name,
            payload,
            path: location.pathname,
            at: new Date().toISOString()
        });
        if (events.length > 500) events.splice(0, events.length - 500);
        write(EVENTS_KEY, events);
    }

    function joinWaitlist({ email, handle }) {
        const list = read(WAITLIST_KEY, []);
        const entry = {
            email: email.trim().toLowerCase(),
            handle: handle.trim(),
            at: new Date().toISOString()
        };
        if (!list.some((e) => e.email === entry.email)) list.push(entry);
        write(WAITLIST_KEY, list);
        saveProfile({ email: entry.email, handle: entry.handle, points: (getProfile()?.points || 0) + 10 });
        track('waitlist_join', { handle: entry.handle });
        return entry;
    }

    function getStats() {
        return {
            profile: getProfile(),
            eventCount: read(EVENTS_KEY, []).length,
            waitlistCount: read(WAITLIST_KEY, []).length
        };
    }

    track('page_view', { title: document.title });

    return { getProfile, saveProfile, track, joinWaitlist, getStats };
})();
