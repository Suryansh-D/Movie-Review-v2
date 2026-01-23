const express = require('express');
const router = express.Router();
const Movie = require('../models/Movie');
const Review = require('../models/Review');
const authMiddleware = require('../middleware/auth');

// Get all movies
router.get('/', async (req, res) => {
  try {
    const movies = await Movie.find()
      .populate('addedBy', 'username')
      .sort({ createdAt: -1 });
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get top rated movies (all time)
router.get('/top-rated', async (req, res) => {
  try {
    const movies = await Movie.find({ totalReviews: { $gt: 0 } })
      .populate('addedBy', 'username')
      .sort({ averageRating: -1 })
      .limit(10);
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get top rated movies of this year
router.get('/top-rated-this-year', async (req, res) => {
  try {
    const currentYear = new Date().getFullYear();
    const movies = await Movie.find({
      year: currentYear,
      totalReviews: { $gt: 0 }
    })
      .populate('addedBy', 'username')
      .sort({ averageRating: -1 })
      .limit(10);
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single movie
router.get('/:id', async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id)
      .populate('addedBy', 'username');

    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    res.json(movie);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create movie (ADMIN ONLY)
router.post('/', authMiddleware, async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Admin only.' });
    }

    const { title, year, genre, director, cast, synopsis, posterUrl } = req.body;

    const movie = new Movie({
      title,
      year,
      genre,
      director,
      cast: cast || [],
      synopsis,
      posterUrl: posterUrl || '',
      addedBy: req.user._id
    });

    await movie.save();
    await movie.populate('addedBy', 'username');

    res.status(201).json({
      message: 'Movie added successfully',
      movie
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update movie (ADMIN ONLY)
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Admin only.' });
    }

    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    const { title, year, genre, director, cast, synopsis, posterUrl } = req.body;

    movie.title = title || movie.title;
    movie.year = year || movie.year;
    movie.genre = genre || movie.genre;
    movie.director = director || movie.director;
    movie.cast = cast || movie.cast;
    movie.synopsis = synopsis || movie.synopsis;
    movie.posterUrl = posterUrl !== undefined ? posterUrl : movie.posterUrl;

    await movie.save();
    await movie.populate('addedBy', 'username');

    res.json({
      message: 'Movie updated successfully',
      movie
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete movie (ADMIN ONLY)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Admin only.' });
    }

    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    // Delete all reviews for this movie
    await Review.deleteMany({ movie: req.params.id });

    await Movie.findByIdAndDelete(req.params.id);

    res.json({ message: 'Movie and associated reviews deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;