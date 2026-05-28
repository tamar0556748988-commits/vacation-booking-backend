const Room = require('../model/room');
const Category = require('../model/category');

const getAllRooms = async () => {
    return await Room.find().lean();
};

const getRoomById = async (id) => {
    return await Room.findById(id).lean();
};

const addRoom = async (data) => {
    const newRoom = new Room(data);
    return await newRoom.save();
};

const updateRoom = async (id, data) => {
    return await Room.findByIdAndUpdate(id, data, { new: true });
};

const deleteRoom = async (id) => {
    return await Room.findByIdAndDelete(id);
};

const getRoomsByCategory = async (categoryId) => {
    return await Room.find({ category: categoryId }).lean();
};

const getRoomsByCategoryAndAmenity = async (categoryId, amenity) => {
    try {
        const filter = { category: categoryId };
        if (amenity) {
            filter['amenities'] = { $regex: amenity, $options: 'i' };
        }
        console.log('filter:', filter);
        const result = await Room.find(filter).lean();
        console.log('result:', result);
        return result;
    } catch (err) {
        console.error('שגיאה ב-getRoomsByCategoryAndAmenity:', err);
        throw err;
    }
};

// עדכון פונקציית החיפוש: הוספנו תמיכה ב-subCategory מה-Query הראשי
const searchRooms = async ({ city, propertyType, subCategory, adults, children }) => {
    const filter = {};

    // 1. סינון לפי עיר
    if (city) {
        filter['location.city'] = { $regex: city, $options: 'i' };
    }

    // 2. סינון לפי סוג הנכס הראשי
    if (propertyType) {
        filter['type'] = { $regex: propertyType.replace(/s$/, ''), $options: 'i' };
    }

    // 3. הסינון החדש: לפי תת-קטגוריה (הצ'יפים המהירים מעמוד הבית)
    if (subCategory) {
        filter['subCategory'] = subCategory; 
    }

    // 4. סינון לפי כמות אורחים מקסימלית
    const totalGuests = (parseInt(adults) || 0) + (parseInt(children) || 0);
    if (totalGuests > 0) {
        filter['maxGuests'] = { $gte: totalGuests };
    }

    console.log('Mongoose executing search with filter:', filter);
    return await Room.find(filter).lean();
};

module.exports = { 
    getAllRooms, 
    getRoomById, 
    addRoom, 
    updateRoom, 
    deleteRoom, 
    searchRooms, 
    getRoomsByCategory,
    getRoomsByCategoryAndAmenity
};