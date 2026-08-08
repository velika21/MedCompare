const mongoose = require('mongoose')
const dotenv = require('dotenv')
dotenv.config()

const Review = require('./models/Review')
const Hospital = require('./models/Hospital')
const User = require('./models/User')

async function seedReviews() {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('Connected...')

    const hospitals = await Hospital.find({}).limit(6)
    const users = await User.find({}).limit(3)

    if (users.length === 0) {
      console.log('No users found — register at least 2 users first then run this again')
      process.exit(1)
    }

    await Review.deleteMany({})

    const reviews = []
    const comments = [
      ['Very clean and professional staff. Got my MRI results within 2 hours. Highly recommend.', 5],
      ['Good facilities but waiting time was long. Reports were accurate though.', 4],
      ['Affordable prices compared to other hospitals. Staff was helpful.', 4],
      ['Average experience. Nothing exceptional but nothing bad either.', 3],
      ['Excellent doctors and modern equipment. Worth the price.', 5],
      ['Had to wait 45 minutes past my appointment. Reports were good though.', 3],
      ['Best hospital in Indore for MRI. Quick and accurate.', 5],
      ['Decent service, clean environment. Parking is a problem.', 4],
      ['Very professional. Doctor explained the report in detail.', 5],
      ['Reasonable prices. Got my blood test done quickly.', 4],
    ]

    for (let h = 0; h < Math.min(hospitals.length, 6); h++) {
      const hospital = hospitals[h]
      let totalRating = 0
      const reviewCount = Math.floor(Math.random() * 3) + 2

      for (let r = 0; r < reviewCount; r++) {
        const user = users[r % users.length]
        const [comment, rating] = comments[(h * 3 + r) % comments.length]

        // Check if this user already has a review for this hospital
        const exists = reviews.find(
          rv => rv.user.toString() === user._id.toString() &&
                rv.hospital.toString() === hospital._id.toString()
        )
        if (exists) continue

        reviews.push({
          user: user._id,
          hospital: hospital._id,
          rating,
          comment
        })
        totalRating += rating
      }

      // Update hospital rating
      const hospitalReviews = reviews.filter(
        rv => rv.hospital.toString() === hospital._id.toString()
      )
      if (hospitalReviews.length > 0) {
        const avg = totalRating / hospitalReviews.length
        await Hospital.findByIdAndUpdate(hospital._id, {
          rating: Math.round(avg * 10) / 10,
          totalReviews: hospitalReviews.length
        })
      }
    }

    await Review.insertMany(reviews)
    console.log(`Seeded ${reviews.length} reviews across ${Math.min(hospitals.length, 6)} hospitals`)
    mongoose.connection.close()
  } catch (err) {
    console.error('Error:', err.message)
    process.exit(1)
  }
}

seedReviews()