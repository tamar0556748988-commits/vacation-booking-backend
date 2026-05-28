const Booking = require('../model/booking');

const getAllBookings = async () => await Booking.find().populate('user room');
const getBookingById = async (id) => await Booking.findById(id).populate('user room');

// ⬇️ הפונקציה המעודכנת שבודקת זמינות חדר וזורקת שגיאה באנגלית
const addBooking = async (bookingData) => {
    const isAvailable = await checkRoomAvailability(
        bookingData.room, 
        bookingData.checkInDate, 
        bookingData.checkOutDate
    );

    if (!isAvailable) {
        throw new Error('Room is not available for the selected dates');
    }

    const newBooking = new Booking(bookingData);
    return await newBooking.save();
};

const updateBookingStatus = async (id, status) => {
    return await Booking.findByIdAndUpdate(id, { status }, { new: true });
};

const deleteBooking = async (id) => await Booking.findByIdAndDelete(id);

const getBookingsByRoom = async (roomId) => {
    return await Booking.find({ room: roomId });
};

const checkRoomAvailability = async (roomId, checkIn, checkOut) => {
    const conflict = await Booking.findOne({
        room: roomId,
        status: { $in: ['pending', 'confirmed'] }, 
        checkInDate: { $lt: new Date(checkOut) },
        checkOutDate: { $gt: new Date(checkIn) }
    });
    
    return !conflict;
};

module.exports = { 
    getAllBookings, 
    getBookingById, 
    addBooking, 
    updateBookingStatus, 
    deleteBooking, 
    getBookingsByRoom,
    checkRoomAvailability 
};
