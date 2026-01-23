require('dotenv').config();
const mongoose = require('mongoose');
const Movie = require('./models/Movie');
const User = require('./models/User');
const Review = require('./models/Review');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ MongoDB Connected');
    } catch (error) {
        console.error('❌ MongoDB Connection Error:', error.message);
        process.exit(1);
    }
};

// 10 movies already on the platform (existing catalog)
const sampleMovies = [
    {
        title: "The Shawshank Redemption",
        year: 1994,
        genre: "Drama",
        director: "Frank Darabont",
        cast: ["Tim Robbins", "Morgan Freeman", "Bob Gunton"],
        synopsis: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
        posterUrl: "https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_.jpg"
    },
    {
        title: "The Godfather",
        year: 1972,
        genre: "Crime",
        director: "Francis Ford Coppola",
        cast: ["Marlon Brando", "Al Pacino", "James Caan"],
        synopsis: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
        posterUrl: "https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg"
    },
    {
        title: "The Dark Knight",
        year: 2008,
        genre: "Action",
        director: "Christopher Nolan",
        cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart"],
        synopsis: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
        posterUrl: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg"
    },
    {
        title: "Pulp Fiction",
        year: 1994,
        genre: "Crime",
        director: "Quentin Tarantino",
        cast: ["John Travolta", "Uma Thurman", "Samuel L. Jackson"],
        synopsis: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.",
        posterUrl: "https://m.media-amazon.com/images/M/MV5BNGNhMDIzZTUtNTBlZi00MTRlLWFjM2ItYzViMjE3YzI5MjljXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg"
    },
    {
        title: "Forrest Gump",
        year: 1994,
        genre: "Drama",
        director: "Robert Zemeckis",
        cast: ["Tom Hanks", "Robin Wright", "Gary Sinise"],
        synopsis: "The presidencies of Kennedy and Johnson, the Vietnam War, and other historical events unfold from the perspective of an Alabama man with an IQ of 75, whose only desire is to be reunited with his childhood sweetheart.",
        posterUrl: "https://m.media-amazon.com/images/M/MV5BNWIwODRlZTUtY2U3ZS00Yzg1LWJhNzYtMmZiYmEyNmU1NjMzXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_.jpg"
    },
    {
        title: "Inception",
        year: 2010,
        genre: "Sci-Fi",
        director: "Christopher Nolan",
        cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page"],
        synopsis: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
        posterUrl: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg"
    },
    {
        title: "The Matrix",
        year: 1999,
        genre: "Sci-Fi",
        director: "Lana Wachowski, Lilly Wachowski",
        cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"],
        synopsis: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
        posterUrl: "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_.jpg"
    },
    {
        title: "Interstellar",
        year: 2014,
        genre: "Sci-Fi",
        director: "Christopher Nolan",
        cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
        synopsis: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
        posterUrl: "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg"
    },
    {
        title: "Parasite",
        year: 2019,
        genre: "Thriller",
        director: "Bong Joon-ho",
        cast: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong"],
        synopsis: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
        posterUrl: "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_.jpg"
    },
    {
        title: "The Lord of the Rings: The Return of the King",
        year: 2003,
        genre: "Fantasy",
        director: "Peter Jackson",
        cast: ["Elijah Wood", "Viggo Mortensen", "Ian McKellen"],
        synopsis: "Gandalf and Aragorn lead the World of Men against Sauron's army to draw his gaze from Frodo and Sam as they approach Mount Doom with the One Ring.",
        posterUrl: "https://m.media-amazon.com/images/M/MV5BNzA5ZDNlZWMtM2NhNS00NDJjLTk4NDItYTRmY2EwMWZlMTY3XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg"
    }
];

const seedDatabase = async () => {
    try {
        await connectDB();

        console.log('🗑️  Clearing existing data...');
        await Movie.deleteMany({});
        await Review.deleteMany({});
        // Don't delete users - keep existing ones

        // Create or get admin user
        let admin = await User.findOne({ email: 'admin@moviereview.com' });
        if (!admin) {
            console.log('👤 Creating admin user...');
            admin = new User({
                username: 'admin',
                email: 'admin@moviereview.com',
                password: 'admin123',
                role: 'admin'
            });
            await admin.save();
            console.log('✅ Admin user created');
            console.log('   Email: admin@moviereview.com');
            console.log('   Password: admin123');
            console.log('   Role: admin');
        } else {
            console.log('✅ Admin user already exists');
        }

        // Create sample user
        let user = await User.findOne({ email: 'user@moviereview.com' });
        if (!user) {
            console.log('👤 Creating sample user...');
            user = new User({
                username: 'moviefan',
                email: 'user@moviereview.com',
                password: 'user123',
                role: 'user'
            });
            await user.save();
            console.log('✅ Sample user created');
            console.log('   Email: user@moviereview.com');
            console.log('   Password: user123');
            console.log('   Role: user');
        } else {
            console.log('✅ Sample user already exists');
        }

        console.log('\n🎬 Adding platform movies (existing catalog)...');
        console.log('   These movies are already on the platform.');
        console.log('   Admin can add more movies later.\n');

        for (const movieData of sampleMovies) {
            const movie = new Movie({
                ...movieData,
                addedBy: admin._id
            });
            await movie.save();
            console.log(`   ✅ Added: ${movie.title} (${movie.year})`);
        }

        console.log('\n⭐ Adding sample reviews...');
        const movies = await Movie.find();

        // Add random reviews to make ratings interesting
        for (const movie of movies) {
            const numReviews = Math.floor(Math.random() * 5) + 3; // 3-7 reviews per movie

            for (let i = 0; i < numReviews; i++) {
                const rating = Math.floor(Math.random() * 3) + 8; // Random rating 8-10
                const comments = [
                    "Absolutely masterpiece! One of the best films I've ever seen.",
                    "Amazing cinematography and storytelling. Highly recommended!",
                    "A must-watch! The acting was phenomenal.",
                    "Incredible movie that stays with you long after watching.",
                    "Outstanding film. Every scene was perfectly crafted.",
                    "Brilliant direction and powerful performances throughout.",
                    "A timeless classic that never gets old.",
                    "Exceptional storytelling and memorable characters."
                ];

                const review = new Review({
                    movie: movie._id,
                    user: i === 0 ? admin._id : user._id,
                    rating: rating,
                    comment: comments[Math.floor(Math.random() * comments.length)]
                });

                await review.save();
            }

            // Update movie ratings
            const reviews = await Review.find({ movie: movie._id });
            const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
            const averageRating = totalRating / reviews.length;

            movie.averageRating = parseFloat(averageRating.toFixed(1));
            movie.totalReviews = reviews.length;
            await movie.save();

            console.log(`   ⭐ ${movie.title}: ${movie.averageRating}/10 (${reviews.length} reviews)`);
        }

        console.log('\n' + '='.repeat(60));
        console.log('🎉 DATABASE SEEDED SUCCESSFULLY!');
        console.log('='.repeat(60));

        console.log('\n📊 SUMMARY:');
        console.log(`   ✅ ${sampleMovies.length} movies added to platform`);
        console.log(`   ✅ All movies have ratings and reviews`);
        console.log(`   ✅ Admin account ready`);
        console.log(`   ✅ Sample user account ready`);

        console.log('\n🔐 LOGIN CREDENTIALS:');
        console.log('\n   👑 ADMIN (can add movies):');
        console.log('      Email: admin@moviereview.com');
        console.log('      Password: admin123');

        console.log('\n   👤 USER (can only rate/review):');
        console.log('      Email: user@moviereview.com');
        console.log('      Password: user123');

        console.log('\n📝 NOTES:');
        console.log('   - These 10 movies are the existing platform catalog');
        console.log('   - Admin can add more movies using the + button');
        console.log('   - Users cannot add movies (+ button hidden for users)');
        console.log('   - Everyone can rate and review movies');

        console.log('\n' + '='.repeat(60));

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();