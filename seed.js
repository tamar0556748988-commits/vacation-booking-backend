const mongoose = require('mongoose');
const Room = require('./model/room');
const Category = require('./model/category');
const User = require('./model/user');

mongoose.connect('mongodb://localhost:27017/VacationVibeDB')
  .then(async () => {
    console.log('Connected to Database...');

    await Room.deleteMany({});
    await Category.deleteMany({});
    await User.deleteMany({ email: 'admin@vacation.com' });

    const owner = await User.create({
      fullName: 'Admin User',
      email: 'admin@vacation.com',
      password: '12345678',
      phone: '050-0000000',
      role: 'admin'
    });

    await Category.create({ name: 'Villa',     tzimmerName: 'וילה', description: 'Luxury villas with private pools', color: '#1e6fa8' });
    await Category.create({ name: 'Zimmer',    tzimmerName: 'צימר', description: 'Cozy zimmers in nature settings',  color: '#2d8a5e' });
    await Category.create({ name: 'Apartment', tzimmerName: 'דירה', description: 'Comfortable family apartments',    color: '#7c5cbf' });

    await Room.insertMany([

      // VILLA — Villa with Pool
      {
        name: 'Villa with Pool - Jerusalem',
        location: { city: 'Jerusalem', area: ['Center'] },
        price: 1200,
        description: 'Stunning luxury stone villa with an infinity pool and breathtaking views.',
        images: ['/uploads/horada5.jpg'],
        maxGuests: 12, bedrooms: 4, bathrooms: 3,
        amenities: ['Pool', 'WiFi', 'Parking'],
        type: 'Villa', subCategory: 'Villa with Pool', owner: owner._id
      },
      {
        name: 'Villa with Pool - Beit Shemesh',
        location: { city: 'Beit Shemesh', area: ['Center'] },
        price: 1300,
        description: 'Aesthetic minimalist concrete architectural marvel with a heated pool.',
        images: ['/uploads/horada3.jpg'],
        maxGuests: 10, bedrooms: 3, bathrooms: 2,
        amenities: ['Pool', 'WiFi', 'BBQ'],
        type: 'Villa', subCategory: 'Villa with Pool', owner: owner._id
      },

      // VILLA — Large Family Villa
      {
        name: 'Large Family Villa - Eilat',
        location: { city: 'Eilat', area: ['South'] },
        price: 1500,
        description: 'Modern coastal oasis featuring expansive floor-to-ceiling glass design.',
        images: ['/uploads/horada14.jpg'],
        maxGuests: 14, bedrooms: 5, bathrooms: 3,
        amenities: ['Pool', 'BBQ', 'WiFi'],
        type: 'Villa', subCategory: 'Large Family Villa', owner: owner._id
      },
      {
        name: 'Large Family Villa - Har Shmuel',
        location: { city: 'Har Shmuel', area: ['Center'] },
        price: 1400,
        description: 'Palatial estate with symmetrical Mediterranean gardens and premium finishing.',
        images: ['/uploads/Modern Luxury Home with Sleek Architecture & Poolside Elegance.jpg'],
        maxGuests: 16, bedrooms: 6, bathrooms: 4,
        amenities: ['Pool', 'Garden', 'WiFi', 'Parking'],
        type: 'Villa', subCategory: 'Large Family Villa', owner: owner._id
      },

      // VILLA — Villa with Garden
      {
        name: 'Villa with Garden - Beit Shemesh',
        location: { city: 'Beit Shemesh', area: ['Center'] },
        price: 900,
        description: 'Bohemian luxury villa surrounded by old olive trees and lavender fields.',
        images: ['/uploads/horada18.jpg'],
        maxGuests: 10, bedrooms: 4, bathrooms: 2,
        amenities: ['Garden', 'BBQ', 'WiFi'],
        type: 'Villa', subCategory: 'Villa with Garden', owner: owner._id
      },
      {
        name: 'Villa with Garden - Arad',
        location: { city: 'Arad', area: ['South'] },
        price: 850,
        description: 'Desert modernism estate with an architectural gravel patio and native flora.',
        images: ['/uploads/villa.jpg'],
        maxGuests: 8, bedrooms: 3, bathrooms: 2,
        amenities: ['Garden', 'WiFi', 'Parking'],
        type: 'Villa', subCategory: 'Villa with Garden', owner: owner._id
      },

      // VILLA — Quiet & Secluded
      {
        name: 'Secluded Villa - Meron',
        location: { city: 'Meron', area: ['North'] },
        price: 1100,
        description: 'Hidden dark-wood architectural cabin nestled inside a wild Galilee forest.',
        images: ['/uploads/Clean Livingroom.jpg'],
        maxGuests: 8, bedrooms: 3, bathrooms: 2,
        amenities: ['WiFi', 'Garden', 'Parking'],
        type: 'Villa', subCategory: 'Quiet & Secluded', owner: owner._id
      },
      {
        name: 'Quiet Villa - Safed',
        location: { city: 'Safed', area: ['North'] },
        price: 1050,
        description: 'Ancient mountain sanctuary built with historic stone and Japandi minimal interior.',
        images: ['/uploads/Love4aesthetics _ Linktree.jpg'],
        maxGuests: 6, bedrooms: 3, bathrooms: 2,
        amenities: ['WiFi', 'BBQ', 'Balcony'],
        type: 'Villa', subCategory: 'Quiet & Secluded', owner: owner._id
      },

      // ZIMMER — Family Zimmer
      {
        name: 'Family Zimmer - Tiberias',
        location: { city: 'Tiberias', area: ['North'] },
        price: 480,
        description: 'High-ceiling wooden chalet with warm family atmosphere.',
        images: ['/uploads/horada15.jpg'],
        maxGuests: 6, bedrooms: 2, bathrooms: 1,
        amenities: ['WiFi', 'Parking', 'Balcony'],
        type: 'Zimmer', subCategory: 'Family Zimmer', owner: owner._id
      },
      {
        name: 'Family Zimmer - Meron',
        location: { city: 'Meron', area: ['North'] },
        price: 420,
        description: 'Warm, textured Nordic interior cottage built for ultimate mountain family relaxation.',
        images: ['/uploads/Hot Sale Portable Wooden Prefabricated Tiny House For Sale - Buy Hot Sale Portable Wooden Prefabricated Tiny House For Sale Product on Alibaba_com.jpg'],
        maxGuests: 5, bedrooms: 2, bathrooms: 1,
        amenities: ['WiFi', 'Garden', 'BBQ'],
        type: 'Zimmer', subCategory: 'Family Zimmer', owner: owner._id
      },

      // ZIMMER — Zimmer in Nature
      {
        name: 'Nature Zimmer - Safed',
        location: { city: 'Safed', area: ['North'] },
        price: 450,
        description: 'Earthy organic design cabin featuring private panoramic glass walls.',
        images: ['/uploads/Perfect Spot for Tiny Tranquility_ Small Cabin___.jpg'],
        maxGuests: 4, bedrooms: 2, bathrooms: 1,
        amenities: ['Jacuzzi', 'WiFi', 'Balcony'],
        type: 'Zimmer', subCategory: 'Zimmer in Nature', owner: owner._id
      },

      // ZIMMER — Zimmer with Jacuzzi
      {
        name: 'Zimmer with Jacuzzi - Kinneret',
        location: { city: 'Kinneret', area: ['North'] },
        price: 550,
        description: 'Romantic wooden zimmer with a private outdoor jacuzzi and stunning lake views.',
        images: ['/uploads/29 Small Bathroom With Tub And Shower Combo Farmhouse Ideas for a Timeless and Cozy Look.jpg'],
        maxGuests: 4, bedrooms: 2, bathrooms: 1,
        amenities: ['Jacuzzi', 'WiFi', 'Balcony'],
        type: 'Zimmer', subCategory: 'Zimmer with Jacuzzi', owner: owner._id
      },
      {
        name: 'Zimmer with Jacuzzi - Rosh Pina',
        location: { city: 'Rosh Pina', area: ['North'] },
        price: 580,
        description: 'Cozy stone zimmer with a bubbling jacuzzi under the open Galilee sky.',
        images: ['/uploads/ja.jpg'],
        maxGuests: 3, bedrooms: 1, bathrooms: 1,
        amenities: ['Jacuzzi', 'WiFi', 'Garden'],
        type: 'Zimmer', subCategory: 'Zimmer with Jacuzzi', owner: owner._id
      },

      // ZIMMER — Zimmer with Pool
      {
        name: 'Zimmer with Pool - Galilee',
        location: { city: 'Galilee', area: ['North'] },
        price: 620,
        description: 'Luxurious tropical zimmer with a private pool surrounded by palm trees.',
        images: ['/uploads/Pure elegance, modern luxury & tropical vibes — this villa is where dreams live!.jpg'],
        maxGuests: 6, bedrooms: 2, bathrooms: 1,
        amenities: ['Pool', 'WiFi', 'BBQ'],
        type: 'Zimmer', subCategory: 'Zimmer with Pool', owner: owner._id
      },
      {
        name: 'Zimmer with Pool - Nazareth',
        location: { city: 'Nazareth', area: ['North'] },
        price: 590,
        description: 'Modern zimmer with a sparkling private pool and breathtaking valley views.',
        images: ['/uploads/horada5.jpg'],
        maxGuests: 5, bedrooms: 2, bathrooms: 1,
        amenities: ['Pool', 'WiFi', 'Parking'],
        type: 'Zimmer', subCategory: 'Zimmer with Pool', owner: owner._id
      },

      // APARTMENT — Near the Western Wall
      {
        name: 'Apartment Near Western Wall - Jerusalem',
        location: { city: 'Jerusalem', area: ['Center'] },
        price: 750,
        description: 'Historic vaulted stone arch ceilings blended seamlessly with contemporary luxury furniture.',
        images: [
          '/uploads/Ideas de Diseño Interior Minimalista para Salón.jpg',
          '/uploads/Modern Minimalist Kitchen with Wooden Accents and Sea View _ Cozy & Elegant Home Design Inspiration.jpg'
        ],
        maxGuests: 6, bedrooms: 2, bathrooms: 1,
        amenities: ['WiFi', 'Elevator', 'Shabbat Hotplate'],
        type: 'Apartment', subCategory: 'Near the Western Wall', owner: owner._id
      },
      {
        name: 'Luxury Apartment - Western Wall Quarter',
        location: { city: 'Jerusalem', area: ['Center'] },
        price: 800,
        description: 'Elegant Jerusalem stone apartment steps away from the Western Wall plaza.',
        images: ['/uploads/Simplicity that creates natural harmony.jpg'],
        maxGuests: 5, bedrooms: 2, bathrooms: 1,
        amenities: ['WiFi', 'Elevator', 'Shabbat Hotplate'],
        type: 'Apartment', subCategory: 'Near the Western Wall', owner: owner._id
      },

      // APARTMENT — Large Family Apartment
      {
        name: 'Large Family Apartment - Tel Aviv',
        location: { city: 'Tel Aviv', area: ['Center'] },
        price: 950,
        description: 'Spacious modern apartment with an open-plan living area perfect for large families.',
        images: [
          '/uploads/Living room design.jpg',
          '/uploads/Clean Livingroom.jpg'
        ],
        maxGuests: 10, bedrooms: 4, bathrooms: 2,
        amenities: ['WiFi', 'Parking', 'Elevator'],
        type: 'Apartment', subCategory: 'Large Family Apartment', owner: owner._id
      },
      {
        name: 'Large Family Apartment - Bnei Brak',
        location: { city: 'Bnei Brak', area: ['Center'] },
        price: 880,
        description: 'Bright and airy apartment with multiple rooms ideal for family gatherings.',
        images: ['/uploads/Modern Minimalist Bedroom Design Ideas.jpg'],
        maxGuests: 8, bedrooms: 3, bathrooms: 2,
        amenities: ['WiFi', 'Parking', 'Shabbat Hotplate'],
        type: 'Apartment', subCategory: 'Large Family Apartment', owner: owner._id
      },

      // APARTMENT — Near Synagogues
      {
        name: 'Apartment Near Synagogues - Bnei Brak',
        location: { city: 'Bnei Brak', area: ['Center'] },
        price: 650,
        description: 'Comfortable apartment located within walking distance of major synagogues.',
        images: ['/uploads/house.jpg'],
        maxGuests: 6, bedrooms: 2, bathrooms: 1,
        amenities: ['WiFi', 'Shabbat Hotplate', 'Elevator'],
        type: 'Apartment', subCategory: 'Near Synagogues', owner: owner._id
      },
      {
        name: 'Apartment Near Synagogues - Jerusalem',
        location: { city: 'Jerusalem', area: ['Center'] },
        price: 700,
        description: 'Traditional Jerusalem apartment surrounded by historic synagogues and yeshivot.',
        images: ['/uploads/Modernes Fertighaus mit Satteldach.jpg'],
        maxGuests: 5, bedrooms: 2, bathrooms: 1,
        amenities: ['WiFi', 'Shabbat Hotplate', 'Parking'],
        type: 'Apartment', subCategory: 'Near Synagogues', owner: owner._id
      },

      // APARTMENT — High Floor Apartment
      {
        name: 'High Floor Apartment - Tel Aviv',
        location: { city: 'Tel Aviv', area: ['Center'] },
        price: 1100,
        description: 'Stunning high-floor apartment with panoramic city and sea views.',
        images: ['/uploads/Modern Minimalist Bedroom Design Ideas.jpg'],
        maxGuests: 6, bedrooms: 3, bathrooms: 2,
        amenities: ['WiFi', 'Elevator', 'Parking', 'Balcony'],
        type: 'Apartment', subCategory: 'High Floor Apartment', owner: owner._id
      },
      {
        name: 'High Floor Apartment - Ramat Gan',
        location: { city: 'Ramat Gan', area: ['Center'] },
        price: 980,
        description: 'Modern high-rise apartment with floor-to-ceiling windows and city skyline views.',
        images: ['/uploads/100+ Moderne Pergola Design Trends & Gestaltungsideen für stilvolle Outdoor-Bereiche.jpg'],
        maxGuests: 4, bedrooms: 2, bathrooms: 1,
        amenities: ['WiFi', 'Elevator', 'Balcony'],
        type: 'Apartment', subCategory: 'High Floor Apartment', owner: owner._id
      }

    ]);

    console.log('✅ Premium seed data inserted successfully!');
    mongoose.disconnect();
  })
  .catch(err => console.log(err));