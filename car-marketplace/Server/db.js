//db.js
const mongoose = require('mongoose');

// const uri = 'mongodb+srv://mohit10209:12345@cluster.iqj4l.mongodb.net/?retryWrites=true&w=majority&appName=Cluster';
const uri = 'mongodb+srv://iffat:iffat@cluster0.eu8bbao.mongodb.net/?appName=Cluster0';

mongoose.connect(uri)
  .then(() => {
    console.log('Connected to MongoDB successfully');
  })
  .catch((error) => {
    console.error('Error connecting to MongoDB:', error.message);
  });

// Optional: Add some connection event listeners
// after mongoose.connect(...).then(...)

mongoose.connection.on('connected', () => {
  console.log('Mongoose connected to db');
console.log('Mongoose connection db name:', mongoose.connection.name);
console.log('Mongoose connection host/port:', mongoose.connection.host, mongoose.connection.port);

});

mongoose.connection.on('error', (err) => {
  console.error('Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('Mongoose disconnected');
});
// Export the mongoose connection for use in other modules
module.exports = mongoose;
