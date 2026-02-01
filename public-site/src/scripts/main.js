/**
 * Eventify Public Site Main Script
 * Aggregates all modules.
 */

import { initMobileMenu } from './modules/mobileMenu.js';
import { initSmoothScroll } from './modules/smoothScroll.js';
import { initEventFilter } from './modules/eventFilter.js';
import { initBookingModal } from './modules/bookingModal.js';

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initSmoothScroll();
    initEventFilter();
    initBookingModal();
});
