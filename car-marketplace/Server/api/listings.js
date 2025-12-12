// routes/listings.js
const express = require('express');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const mongoose = require('mongoose');

const CarListing = require('../models/CarListing');

const router = express.Router();

// quick debug to ensure model import is correct
console.log('CarListing typeof:', typeof CarListing);
try { console.log('CarListing.modelName:', CarListing.modelName); } catch (e) { console.log('CarListing.modelName error:', e.message); }

// multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath, { recursive: true });
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1E9)}`;
    cb(null, `${uniqueSuffix}-${file.originalname}`);
  }
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype && file.mimetype.startsWith('image/')) cb(null, true);
  else cb(new Error('Only image files are allowed!'), false);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }
}).array('images', 5);

// Helper: determine whether id looks like Mongo _id or numeric listing_id
function parseId(id) {
  if (!id) return null;
  if (mongoose.Types.ObjectId.isValid(id)) return { _id: id };
  // try numeric
  const num = Number(id);
  if (!Number.isNaN(num)) return { listing_id: num };
  // fallback to string match
  return { listing_id: id };
}

// CREATE listing (with images)
router.post('/listings', upload, async (req, res) => {
  try {
    const files = req.files || [];
    if (files.length === 0) {
      return res.status(400).json({ message: 'At least one image file is required' });
    }

    const images = files.map(f => ({ url: `/uploads/${f.filename}`, filename: f.filename }));
    const payload = { ...req.body, images };

    const newListing = new CarListing(payload);
    const saved = await newListing.save();
    res.status(201).json(saved);
  } catch (error) {
    console.error('Error creating listing:', error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation failed', details: error.errors });
    }
    res.status(500).json({ message: 'Error creating listing', error: error.message });
  }
});

// READ all listings
router.get('/listings', async (req, res) => {
  try {
    const listings = await CarListing.find().sort({ listing_id: -1 }).lean();
    res.status(200).json(listings);
  } catch (err) {
    console.error('Error fetching listings:', err);
    res.status(500).json({ message: 'Error fetching listings', error: err.message });
  }
});

// READ single listing by listing_id or _id
router.get('/listings/:id', async (req, res) => {
  try {
    const filter = parseId(req.params.id);
    const listing = await CarListing.findOne(filter).lean();
    if (!listing) return res.status(404).json({ message: 'Listing not found' });

    // No Review model present — skip reviews/ratings logic
    res.status(200).json(listing);
  } catch (err) {
    console.error('Error fetching single listing:', err);
    res.status(500).json({ message: 'Error fetching listing', error: err.message });
  }
});

// UPDATE listing (fields and optional images) - single consolidated route
router.put('/listings/:id', upload, async (req, res) => {
  try {
    const filter = parseId(req.params.id);
    const listing = await CarListing.findOne(filter);
    if (!listing) return res.status(404).json({ message: 'Listing not found' });

    // handle uploaded images (if any)
    const files = req.files || [];
    if (files.length > 0) {
      // delete old images from disk (best-effort)
      if (Array.isArray(listing.images)) {
        listing.images.forEach(img => {
          try {
            const imagePath = path.join(__dirname, '../uploads', img.filename);
            if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
          } catch (e) { console.warn('Failed to remove old image:', e.message); }
        });
      }
      req.body.images = files.map(f => ({ url: `/uploads/${f.filename}`, filename: f.filename }));
    }

    req.body.date_updated = Date.now();

    const updated = await CarListing.findOneAndUpdate(filter, { $set: req.body }, { new: true, runValidators: true });
    res.status(200).json(updated);
  } catch (err) {
    console.error('Error updating listing:', err);
    if (err.name === 'ValidationError') return res.status(400).json({ message: 'Validation error', details: err.errors });
    res.status(500).json({ message: 'Error updating listing', error: err.message });
  }
});

// PATCH /listings/:id/status  -> update only listing_status (safer than duplicating PUT)
router.patch('/listings/:id/status', async (req, res) => {
  try {
    const { listing_status } = req.body;
    if (!listing_status) return res.status(400).json({ message: 'listing_status is required' });

    const filter = parseId(req.params.id);
    const updated = await CarListing.findOneAndUpdate(filter, { $set: { listing_status, date_updated: Date.now() } }, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: 'Listing not found' });

    res.status(200).json({ message: 'Status updated', listing: updated });
  } catch (err) {
    console.error('Error updating status:', err);
    res.status(500).json({ message: 'Error updating status', error: err.message });
  }
});

// DELETE listing by _id or listing_id
router.delete('/listings/:id', async (req, res) => {
  try {
    const filter = parseId(req.params.id);
    const deleted = await CarListing.findOneAndDelete(filter);
    if (!deleted) return res.status(404).json({ message: 'Listing not found' });

    // delete files associated with listing (if any)
    if (deleted.images && Array.isArray(deleted.images)) {
      deleted.images.forEach(img => {
        try {
          const imagePath = path.join(__dirname, '../uploads', img.filename);
          if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
        } catch (e) { console.warn('Failed to delete image file:', e.message); }
      });
    }

    res.status(204).send();
  } catch (err) {
    console.error('Error deleting listing:', err);
    res.status(500).json({ message: 'Error deleting listing', error: err.message });
  }
});

module.exports = router;
