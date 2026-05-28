const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');

router.get('/', bookingController.getAllBookings);
router.get('/booked-dates/:roomId', bookingController.getBookedDates); // חדש
router.get('/:id', bookingController.getBookingById);
router.post('/', bookingController.addBooking);
router.put('/:id/status', bookingController.updateBookingStatus);
router.delete('/:id', bookingController.deleteBooking);

module.exports = router;
