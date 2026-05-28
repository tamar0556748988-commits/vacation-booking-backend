const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const rooms = [
  { _id: '1', title: 'Villa with Pool', city: 'Jerusalem', propertyType: 'Villa with Pool', adults: 8, children: 4, price: 1200, image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800' },
  { _id: '2', title: 'Family Apartment', city: 'Jerusalem', propertyType: 'Family Apartment', adults: 6, children: 3, price: 650, image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800' },
  { _id: '3', title: 'Nature Zimmer', city: 'Safed (Tzfat)', propertyType: 'Nature Zimmer', adults: 4, children: 2, price: 450, image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800' },
  { _id: '4', title: 'Zimmer with Jacuzzi', city: 'Tiberias', propertyType: 'Zimmer with Jacuzzi', adults: 2, children: 0, price: 550, image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800' },
  { _id: '5', title: 'Family Villa', city: 'Eilat', propertyType: 'Family Villa', adults: 10, children: 6, price: 1500, image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800' },
  { _id: '6', title: 'Dead Sea Apartment', city: 'Dead Sea', propertyType: 'Apartment', adults: 4, children: 2, price: 800, image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800' },
];

const users = [];

// GET rooms with search
app.get('/api/rooms/search', (req, res) => {
  let result = [...rooms];
  const { city, propertyType, adults, children } = req.query;
  if (city) result = result.filter(r => r.city.toLowerCase().includes(city.toLowerCase()));
  if (propertyType) result = result.filter(r => r.propertyType.toLowerCase().includes(propertyType.toLowerCase()));
  if (adults) result = result.filter(r => r.adults >= parseInt(adults));
  if (children) result = result.filter(r => r.children >= parseInt(children));
  res.json(result);
});

// GET all rooms
app.get('/api/rooms', (req, res) => res.json(rooms));

// GET room by id
app.get('/api/rooms/:id', (req, res) => {
  const room = rooms.find(r => r._id === req.params.id);
  room ? res.json(room) : res.status(404).json({ message: 'Not found' });
});

// GET all users
app.get('/api/users', (req, res) => res.json(users));

// POST user
app.post('/api/users', (req, res) => {
  const user = { _id: Date.now().toString(), ...req.body };
  users.push(user);
  res.status(201).json(user);
});

app.listen(3000, () => console.log('Server running on port 3000'));