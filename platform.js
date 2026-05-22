/**
 * Platform integrations (stubs) — Dynamic.xyz, Whop, Stripe, Cash App
 */
(function () {
    const INTEGRATIONS = [
        { id: 'dynamic', name: 'Dynamic.xyz', status: 'coming_soon', role: 'Login & wallets' },
        { id: 'whop', name: 'Whop', status: 'coming_soon', role: 'Memberships' },
        { id: 'stripe', name: 'Stripe', status: 'coming_soon', role: 'Payments' },
        { id: 'cashapp', name: 'Cash App', status: 'coming_soon', role: 'P2P & tips' }
    ];

    const modal = document.getElementById('member-modal');
    const openBtns = document.querySelectorAll('[data-open-member]');
    const closeBtns = document.querySelectorAll('[data-close-member]');
    const form = document.getElementById('member-form');
    const statusEl = document.getElementById('member-status');
    const profileChip = document.getElementById('profile-chip');

    if (!modal) return;

    renderIntegrations();
    refreshProfileChip();

    openBtns.forEach((btn) => {
        btn.addEventListener('click', () => openModal());
    });

    closeBtns.forEach((btn) => {
        btn.addEventListener('click', () => closeModal());
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
    });

    form?.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = form.email?.value || '';
        const handle = form.handle?.value || '';
        if (!email.includes('@')) {
            setStatus('Enter a valid email.', 'error');
            return;
        }
        window.MonkeFlock?.joinWaitlist({ email, handle });
        setStatus("You're on the flock list. +10 points reserved for launch.", 'success');
        form.reset();
        refreshProfileChip();
        setTimeout(closeModal, 2200);
    });

    function openModal() {
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('menu-open');
        window.MonkeFlock?.track('member_modal_open');
        form?.email?.focus();
    }

    function closeModal() {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        if (!document.getElementById('nav-menu-overlay')?.classList.contains('is-open')) {
            document.body.classList.remove('menu-open');
        }
    }

    function setStatus(msg, type) {
        if (!statusEl) return;
        statusEl.textContent = msg;
        statusEl.className = `member-status is-${type}`;
    }

    function refreshProfileChip() {
        if (!profileChip) return;
        const p = window.MonkeFlock?.getProfile();
        if (p?.handle) {
            profileChip.textContent = `@${p.handle}`;
            profileChip.hidden = false;
        } else if (p?.email) {
            profileChip.textContent = p.email.split('@')[0];
            profileChip.hidden = false;
        } else {
            profileChip.hidden = true;
        }
    }

    function renderIntegrations() {
        const list = document.getElementById('integration-list');
        if (!list) return;
        list.innerHTML = INTEGRATIONS.map((i) => `
            <li class="integration-item">
                <span class="integration-name">${i.name}</span>
                <span class="integration-role">${i.role}</span>
                <span class="integration-badge">${i.status.replace('_', ' ')}</span>
            </li>
        `).join('');
    }
})();
