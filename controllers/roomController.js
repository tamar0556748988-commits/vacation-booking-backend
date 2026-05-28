const roomService = require('../services/roomService');
const Room = require('../model/room');

const getAllRooms = async (req, res) => {
    try {
        const rooms = await roomService.getAllRooms();
        res.status(200).json(rooms);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getRoomById = async (req, res) => {
    try {
        const room = await roomService.getRoomById(req.params.id);
        if (!room) return res.status(404).json({ message: 'Room not found' });
        res.status(200).json(room);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const addRoom = async (req, res) => {
    try {
        const newRoom = await roomService.addRoom(req.body);
        res.status(201).json(newRoom);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const updateRoom = async (req, res) => {
    try {
        const updated = await roomService.updateRoom(req.params.id, req.body);
        if (!updated) return res.status(404).json({ message: 'Room not found' });
        res.status(200).json(updated);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteRoom = async (req, res) => {
    try {
        const deleted = await roomService.deleteRoom(req.params.id);
        if (!deleted) return res.status(404).json({ message: 'Room not found' });
        res.status(200).json({ message: 'Room deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const searchRooms = async (req, res) => {
    try {
        // 1. הוספנו את subCategory לתוך חילוץ הפרמטרים מה-Query
        const { city, propertyType, subCategory, checkIn, checkOut, adults, children, rooms } = req.query;
        
        // 2. העברנו אותו כחלק מהאובייקט שנשלח לפונקציית החיפוש ב-Service
        const rooms_result = await roomService.searchRooms({ 
            city, propertyType, subCategory, checkIn, checkOut, adults, children, rooms 
        });
        
        res.status(200).json(rooms_result);
    } catch (error) {
        console.error('Search error:', error);
        res.status(500).json({ message: error.message });
    }
};

const getRoomsByCategory = async (req, res) => {
    try {
        const rooms = await roomService.getRoomsByCategory(req.params.id);
        res.status(200).json(rooms);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getRoomsByCategoryAndAmenity = async (req, res) => {
    try {
        const { categoryId, amenity } = req.query;
        const rooms = await roomService.getRoomsByCategoryAndAmenity(categoryId, amenity);
        res.status(200).json(rooms);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ← הפונקציה החדשה — מחוץ לכל הפונקציות האחרות
const getRoomsByTypeAndSubCategory = async (req, res) => {
    try {
        const { type, subCategory } = req.query;
        console.log('type:', type, 'subCategory:', subCategory);

        const filter = {};
        if (type)        filter.type        = type;
        if (subCategory) filter.subCategory = subCategory;

        const rooms = await Room.find(filter);
        res.status(200).json(rooms);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

module.exports = { 
    getAllRooms, 
    getRoomById, 
    addRoom, 
    updateRoom, 
    deleteRoom, 
    searchRooms, 
    getRoomsByCategory,
    getRoomsByCategoryAndAmenity,
    getRoomsByTypeAndSubCategory
};