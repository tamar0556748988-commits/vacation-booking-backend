const Category = require('../model/category');

const getAllCategories = async () => await Category.find();

const addCategory = async (catData) => {
    const newCat = new Category(catData);
    return await newCat.save();
};

// מחיקה ועדכון של קטגוריה שמורה בדרך כלל רק למנהל המערכת (Admin)
const deleteCategory = async (id) => await Category.findByIdAndDelete(id);

module.exports = { getAllCategories, addCategory, deleteCategory };