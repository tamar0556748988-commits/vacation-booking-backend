const bookingService = require('../services/bookingService');

const getAllBookings = async (req, res) => {
    try {
        const bookings = await bookingService.getAllBookings();
        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getBookingById = async (req, res) => {
    try {
        const booking = await bookingService.getBookingById(req.params.id);
        if (!booking) return res.status(404).json({ message: 'Booking not found' });
        res.status(200).json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const addBooking = async (req, res) => {
    try {
        const newBooking = await bookingService.addBooking(req.body);
        res.status(201).json(newBooking);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const updateBookingStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const booking = await bookingService.updateBookingStatus(req.params.id, status);
        if (!booking) return res.status(404).json({ message: 'Booking not found' });
        res.status(200).json(booking);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteBooking = async (req, res) => {
    try {
        const deletedBooking = await bookingService.deleteBooking(req.params.id);
        if (!deletedBooking) return res.status(404).json({ message: 'Booking not found' });
        res.status(200).json({ message: 'Booking deleted successfully', deletedBooking });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
const getBookedDates = async (req, res) => {
    try {
        const bookings = await bookingService.getBookingsByRoom(req.params.roomId);
        const dates = bookings.map(b => ({
            checkIn: b.checkIn,
            checkOut: b.checkOut
        }));
        res.status(200).json(dates);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// פונקציה חדשה ב-Controller שרק בודקת זמינות ומחזירה true או false
const checkAvailability = async (req, res) => {
    try {
        const { roomId, checkInDate, checkOutDate } = req.query;
        
        // קריאה לפונקציה הקיימת ב-Service
        const isAvailable = await bookingService.checkRoomAvailability(roomId, checkInDate, checkOutDate);
        
        // מחזיר תשובה רגילה עם סטטוס 200
        res.status(200).json({ available: isAvailable });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// אל תשכחי להוסיף אותה ל-module.exports בסוף הקובץ:
module.exports = { 
    getAllBookings, 
    getBookingById, 
    addBooking, 
    updateBookingStatus, 
    deleteBooking, 
    getBookedDates,
    checkAvailability // <-- להוסיף כאן
};

