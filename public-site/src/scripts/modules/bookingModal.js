/**
 * Booking Modal Module
 * Handles opening and closing of the booking modal.
 */
export function initBookingModal() {
    const bookButtons = document.querySelectorAll('.btn-book'); // Add this class to buttons
    const modal = document.getElementById('booking-modal');

    if (!modal) return;

    const closeBtn = modal.querySelector('.modal__close');
    const cancelBtn = modal.querySelector('.modal__cancel');
    const form = modal.querySelector('form');

    // Open Modal
    bookButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const eventTitle = btn.closest('.event-card')?.querySelector('.event-card__title')?.innerText || "Event";

            // Update modal title/context if needed
            const modalTitle = modal.querySelector('.modal__title');
            if (modalTitle) modalTitle.innerText = `Book: ${eventTitle}`;

            modal.classList.add('modal--open');
            document.body.style.overflow = 'hidden';
        });
    });

    // Close Function
    const closeModal = () => {
        modal.classList.remove('modal--open');
        document.body.style.overflow = '';
    };

    // Close Events
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

    // Close on click outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Form Submit
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            // Simulate API call
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerText;

            submitBtn.innerText = 'Booking...';
            submitBtn.disabled = true;

            setTimeout(() => {
                alert('Booking Confirmed! (This is a demo)');
                closeModal();
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
                form.reset();
            }, 1000);
        });
    }
}
