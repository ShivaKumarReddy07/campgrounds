const mongoose = require('mongoose');
const cities = require('./cities');
const { places, descriptors } = require('./seedhelpers');
const Campground = require('../models/campgrounds');

mongoose.connect('mongodb://localhost:27017/local')
const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', function() {
  console.log('Database connected');
}); 
    const sample = array => array[Math.floor(Math.random() * array.length)];    

const seedDB = async () => {
    await Campground.deleteMany({});
    for (let i = 0; i < 50; i++) {
        const rand1000 = Math.floor(Math.random() * 1000);
        const camp = new Campground({
            location: `${cities[rand1000].city}, ${cities[rand1000].state}`,
            title: `${sample(descriptors)} ${sample(places)}`,
            image: `https://picsum.photos/400?random=${Math.random()}`,
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, eaque.',
            price,
             geometry: {
                            type: "Point",
                            coordinates: [
                                cities[random1000].longitude,
                                cities[random1000].latitude,
                            ]
                        },
                        images: [
                            {
                                url: 'https://res.cloudinary.com/douqbebwk/image/upload/v1600060601/YelpCamp/ahfnenvca4tha00h2ubt.png',
                                filename: 'YelpCamp/ahfnenvca4tha00h2ubt'
                            },
                            {
                                url: 'https://res.cloudinary.com/douqbebwk/image/upload/v1600060601/YelpCamp/ruyoaxgf72nzpi4y6cdi.png',
                                filename: 'YelpCamp/ruyoaxgf72nzpi4y6cdi'
                            }
                        ]
                    })
                    await camp.save();
                }
            }
            
            seedDB().then(() => {
                mongoose.connection.close();
            })
