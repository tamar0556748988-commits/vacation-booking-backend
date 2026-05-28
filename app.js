const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); 
const bookingRoutes = require('./routes/bookingRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const roomRoutes = require('./routes/roomRoutes');
const userRoutes = require('./routes/userRoutes');
const commentRoutes = require('./routes/commentRoutes');
const upload = require('./middleware/imageUpload');

const app = express(); 
const PORT = 3001;
const mongoURI = 'mongodb://localhost:27017/VacationVibeDB';

app.use(cors()); 
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/images', express.static('C:\\Users\\user1\\Documents\\angular-project\\public\\images'));
app.use('/uploads', express.static(require('path').join(__dirname, 'uploads')));

app.use((req, res, next) => {
  console.log(`מגיעה בקשה: ${req.method} לכתובת: ${req.url}`);
  next();
});

app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
  const imageUrl = `http://localhost:3001/uploads/${req.file.filename}`;
  res.json({ url: imageUrl });
});

app.use('/api/bookings', bookingRoutes);
app.use('/api/category', categoryRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/reviews', commentRoutes);
app.use('/api/rooms', roomRoutes);
app.use('/api/users', userRoutes);

mongoose.connect(mongoURI)
  .then(async () => {
    console.log('MongoDB connected to VacationVibeDB...');
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('Collections:', collections.map(c => c.name));
  })
  .catch(err => console.log('Connection error:', err));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});