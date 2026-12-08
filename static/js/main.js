/**
 * main.js - Global Frontend Logic for AyurVedaSetu
 * Handles mobile drawer toggle, smooth interactions, and accessibility.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Drawer Toggle
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      mobileDrawer.classList.toggle('open');
      const isOpen = mobileDrawer.classList.contains('open');
      mobileBtn.setAttribute('aria-expanded', isOpen);
    });

    // Close drawer when clicking outside
    document.addEventListener('click', (e) => {
      if (!mobileBtn.contains(e.target) && !mobileDrawer.contains(e.target)) {
        mobileDrawer.classList.remove('open');
      }
    });
  }
});
