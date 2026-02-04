const bookingForm = document.getElementById('bookingForm');
const bookingResult = document.getElementById('bookingResult');
const bookings = [];

const roomPrices = {
    single: 50,
    double: 80,
    suite: 150
};

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value;
    const checkIn = document.getElementById('checkIn').value;
    const checkOut = document.getElementById('checkOut').value;
    const roomType = document.getElementById('roomType').value;

    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(fullName)) {
        showFeedback('Please enter a valid name (letters and spaces only).', 'error');
        return;
    }

    const parseDate = (dateStr) => {
        const [year, month, day] = dateStr.split('-').map(Number);
        return new Date(year, month - 1, day);
    };

    const checkInDate = parseDate(checkIn);
    const checkOutDate = parseDate(checkOut);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (checkInDate < today) {
        showFeedback('Check-in date cannot be in the past.', 'error');
        return;
    }

    if (checkOutDate <= checkInDate) {
        showFeedback('Check-out date must be after check-in date.', 'error');
        return;
    }

    const diffTime = Math.abs(checkOutDate - checkInDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const totalPrice = diffDays * roomPrices[roomType];

    const newBooking = {
        fullName,
        email,
        checkIn,
        checkOut,
        roomType,
        totalPrice
    };

    bookings.push(newBooking);

    showFeedback(`Success! Booking confirmed for ${fullName}. Total: $${totalPrice} for ${diffDays} night(s).`, 'success');
    bookingForm.reset();
});

function showFeedback(message, type) {
    bookingResult.textContent = message;
    bookingResult.className = `booking-result ${type}`;
}
