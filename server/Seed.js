const mongoose = require('mongoose')
const dotenv = require('dotenv')
dotenv.config()

const Hospital = require('./models/Hospital')

const hospitals = [
  {
    name: 'Bombay Hospital Indore',
    address: { street: 'Ring Road', city: 'Indore', state: 'MP', pincode: '452010' },
    location: { type: 'Point', coordinates: [75.8577, 22.7196] },
    phone: '0731-4077000',
    email: 'info@bombayhospital.com',
    rating: 4.3,
    totalReviews: 124,
    isVerified: true,
    openTime: '08:00',
    closeTime: '21:00',
    tests: [
      { name: 'MRI Brain', price: 4500, duration: '45 min', description: 'High resolution 3T MRI scan' },
      { name: 'X-Ray Chest', price: 300, duration: '10 min', description: 'Digital X-Ray with instant report' },
      { name: 'CT Scan Abdomen', price: 3500, duration: '30 min', description: 'Contrast CT scan' },
      { name: 'Blood CBC', price: 250, duration: 'Same day', description: 'Complete blood count' },
      { name: 'Thyroid Profile', price: 600, duration: 'Same day', description: 'T3, T4, TSH' },
    ]
  },
  {
    name: 'CHL Apollo Hospital',
    address: { street: 'AB Road', city: 'Indore', state: 'MP', pincode: '452001' },
    location: { type: 'Point', coordinates: [75.8780, 22.7243] },
    phone: '0731-4066000',
    email: 'info@chlapollo.com',
    rating: 4.5,
    totalReviews: 230,
    isVerified: true,
    openTime: '07:00',
    closeTime: '22:00',
    tests: [
      { name: 'MRI Brain', price: 5500, duration: '45 min', description: '3T MRI with contrast' },
      { name: 'X-Ray Chest', price: 400, duration: '10 min', description: 'Digital radiography' },
      { name: 'Blood CBC', price: 280, duration: 'Same day', description: 'Complete blood count with differential' },
      { name: 'Thyroid Profile', price: 650, duration: 'Same day', description: 'Comprehensive thyroid panel' },
      { name: 'CT Scan Abdomen', price: 4200, duration: '30 min', description: 'Multi-slice CT scan' },
      { name: 'Ultrasound Abdomen', price: 900, duration: '20 min', description: 'Full abdomen sonography' },
    ]
  },
  {
    name: 'Choithram Hospital',
    address: { street: 'Manik Bagh Road', city: 'Indore', state: 'MP', pincode: '452014' },
    location: { type: 'Point', coordinates: [75.8421, 22.7018] },
    phone: '0731-2362222',
    email: 'info@choithram.com',
    rating: 4.1,
    totalReviews: 98,
    isVerified: true,
    openTime: '08:00',
    closeTime: '20:00',
    tests: [
      { name: 'MRI Brain', price: 3800, duration: '45 min', description: '1.5T MRI scan' },
      { name: 'X-Ray Chest', price: 250, duration: '10 min', description: 'Standard chest X-ray' },
      { name: 'Ultrasound Abdomen', price: 800, duration: '20 min', description: 'Abdominal ultrasound' },
      { name: 'Blood CBC', price: 200, duration: 'Same day', description: 'Complete blood count' },
    ]
  },
  {
    name: 'Medanta Hospital Indore',
    address: { street: 'Scheme 74C, Vijay Nagar', city: 'Indore', state: 'MP', pincode: '452010' },
    location: { type: 'Point', coordinates: [75.8901, 22.7312] },
    phone: '0731-4747474',
    email: 'indore@medanta.org',
    rating: 4.6,
    totalReviews: 312,
    isVerified: true,
    openTime: '07:00',
    closeTime: '23:00',
    tests: [
      { name: 'MRI Brain', price: 6000, duration: '45 min', description: 'Advanced 3T MRI with AI reporting' },
      { name: 'CT Scan Abdomen', price: 4500, duration: '30 min', description: '128-slice CT scanner' },
      { name: 'Blood CBC', price: 300, duration: 'Same day', description: 'Automated CBC with morphology' },
      { name: 'X-Ray Chest', price: 500, duration: '10 min', description: 'High resolution digital X-ray' },
      { name: 'Thyroid Profile', price: 700, duration: 'Same day', description: 'Full thyroid panel with antibodies' },
      { name: 'Ultrasound Abdomen', price: 1100, duration: '20 min', description: '4D ultrasound imaging' },
    ]
  },
  {
    name: 'BCCI Hospital',
    address: { street: 'MG Road', city: 'Indore', state: 'MP', pincode: '452002' },
    location: { type: 'Point', coordinates: [75.8673, 22.7152] },
    phone: '0731-2529999',
    email: 'info@bccihospital.com',
    rating: 3.9,
    totalReviews: 67,
    isVerified: false,
    openTime: '09:00',
    closeTime: '18:00',
    tests: [
      { name: 'Blood CBC', price: 180, duration: 'Same day', description: 'Basic blood count' },
      { name: 'X-Ray Chest', price: 200, duration: '10 min', description: 'Standard X-ray' },
      { name: 'Thyroid Profile', price: 450, duration: 'Same day', description: 'T3, T4, TSH panel' },
    ]
  },
  {
    name: 'Sri Aurobindo Medical College',
    address: { street: 'Indore-Ujjain Road, MR 10', city: 'Indore', state: 'MP', pincode: '453111' },
    location: { type: 'Point', coordinates: [75.7823, 22.6891] },
    phone: '0731-4231000',
    email: 'hospital@saims.edu.in',
    rating: 4.0,
    totalReviews: 156,
    isVerified: true,
    openTime: '07:00',
    closeTime: '22:00',
    tests: [
      { name: 'MRI Brain', price: 3200, duration: '45 min', description: '1.5T MRI' },
      { name: 'CT Scan Abdomen', price: 2800, duration: '30 min', description: 'Standard CT scan' },
      { name: 'X-Ray Chest', price: 180, duration: '10 min', description: 'Chest radiograph' },
      { name: 'Blood CBC', price: 150, duration: 'Same day', description: 'Complete blood count' },
      { name: 'Ultrasound Abdomen', price: 600, duration: '20 min', description: 'Abdominal sonography' },
      { name: 'Thyroid Profile', price: 400, duration: 'Same day', description: 'Basic thyroid panel' },
    ]
  },
  {
    name: 'Vishesh Jupiter Hospital',
    address: { street: 'Scheme No. 94, Ring Road', city: 'Indore', state: 'MP', pincode: '452010' },
    location: { type: 'Point', coordinates: [75.8634, 22.7389] },
    phone: '0731-4288000',
    email: 'info@visheshjupiter.com',
    rating: 4.2,
    totalReviews: 89,
    isVerified: true,
    openTime: '08:00',
    closeTime: '21:00',
    tests: [
      { name: 'MRI Brain', price: 4200, duration: '45 min', description: '1.5T MRI scan' },
      { name: 'X-Ray Chest', price: 280, duration: '10 min', description: 'Digital chest X-ray' },
      { name: 'Blood CBC', price: 220, duration: 'Same day', description: 'Complete blood count' },
      { name: 'CT Scan Abdomen', price: 3800, duration: '30 min', description: 'Contrast CT' },
      { name: 'Ultrasound Abdomen', price: 750, duration: '20 min', description: 'Abdominal ultrasound' },
    ]
  },
  {
    name: 'Arihant Hospital',
    address: { street: 'Annapurna Road, Tilak Nagar', city: 'Indore', state: 'MP', pincode: '452018' },
    location: { type: 'Point', coordinates: [75.8312, 22.7056] },
    phone: '0731-2490000',
    email: 'info@arihanthospital.com',
    rating: 3.8,
    totalReviews: 43,
    isVerified: false,
    openTime: '09:00',
    closeTime: '19:00',
    tests: [
      { name: 'X-Ray Chest', price: 150, duration: '10 min', description: 'Standard X-ray' },
      { name: 'Blood CBC', price: 160, duration: 'Same day', description: 'Basic CBC' },
      { name: 'Ultrasound Abdomen', price: 550, duration: '20 min', description: 'Basic ultrasound' },
      { name: 'Thyroid Profile', price: 380, duration: 'Same day', description: 'T3, T4, TSH' },
    ]
  },
  {
    name: 'Gokuldas Hospital',
    address: { street: 'Sarwate Bus Stand Road', city: 'Indore', state: 'MP', pincode: '452003' },
    location: { type: 'Point', coordinates: [75.8523, 22.7198] },
    phone: '0731-2370100',
    email: 'info@gokuldashospital.com',
    rating: 4.0,
    totalReviews: 78,
    isVerified: true,
    openTime: '08:30',
    closeTime: '20:30',
    tests: [
      { name: 'MRI Brain', price: 3500, duration: '45 min', description: '1.5T MRI' },
      { name: 'X-Ray Chest', price: 220, duration: '10 min', description: 'Digital X-ray' },
      { name: 'Blood CBC', price: 190, duration: 'Same day', description: 'Complete blood count' },
      { name: 'CT Scan Abdomen', price: 3000, duration: '30 min', description: 'Standard CT' },
      { name: 'Thyroid Profile', price: 500, duration: 'Same day', description: 'Thyroid panel' },
    ]
  },
  {
    name: 'Sunshine Hospital',
    address: { street: 'Scheme 54, Vijay Nagar', city: 'Indore', state: 'MP', pincode: '452010' },
    location: { type: 'Point', coordinates: [75.8956, 22.7267] },
    phone: '0731-4001234',
    email: 'info@sunshinehospital.com',
    rating: 4.3,
    totalReviews: 112,
    isVerified: true,
    openTime: '07:30',
    closeTime: '21:30',
    tests: [
      { name: 'MRI Brain', price: 4800, duration: '45 min', description: '3T MRI scan' },
      { name: 'CT Scan Abdomen', price: 4000, duration: '30 min', description: '64-slice CT' },
      { name: 'X-Ray Chest', price: 350, duration: '10 min', description: 'High resolution X-ray' },
      { name: 'Blood CBC', price: 240, duration: 'Same day', description: 'Automated CBC' },
      { name: 'Ultrasound Abdomen', price: 850, duration: '20 min', description: 'Color Doppler ultrasound' },
      { name: 'Thyroid Profile', price: 580, duration: 'Same day', description: 'Complete thyroid panel' },
    ]
  },
  {
    name: 'Criticare Hospital',
    address: { street: 'Race Course Road', city: 'Indore', state: 'MP', pincode: '452003' },
    location: { type: 'Point', coordinates: [75.8712, 22.7089] },
    phone: '0731-4567890',
    email: 'info@criticarehospital.com',
    rating: 4.1,
    totalReviews: 55,
    isVerified: true,
    openTime: '08:00',
    closeTime: '20:00',
    tests: [
      { name: 'MRI Brain', price: 3900, duration: '45 min', description: '1.5T MRI' },
      { name: 'X-Ray Chest', price: 260, duration: '10 min', description: 'Digital chest X-ray' },
      { name: 'Blood CBC', price: 210, duration: 'Same day', description: 'CBC with indices' },
      { name: 'Ultrasound Abdomen', price: 700, duration: '20 min', description: 'Abdominal scan' },
    ]
  },
  {
    name: 'Kokilaben Dhirubhai Ambani Hospital Indore',
    address: { street: 'Scheme 78, Part II, Vijay Nagar', city: 'Indore', state: 'MP', pincode: '452010' },
    location: { type: 'Point', coordinates: [75.9023, 22.7334] },
    phone: '0731-7199000',
    email: 'indore@kokilabenhospital.com',
    rating: 4.7,
    totalReviews: 445,
    isVerified: true,
    openTime: '06:00',
    closeTime: '23:59',
    tests: [
      { name: 'MRI Brain', price: 7500, duration: '45 min', description: '3T wide bore MRI with AI analysis' },
      { name: 'CT Scan Abdomen', price: 5500, duration: '30 min', description: '256-slice CT scanner' },
      { name: 'X-Ray Chest', price: 600, duration: '10 min', description: 'CR/DR digital radiography' },
      { name: 'Blood CBC', price: 350, duration: '4 hours', description: 'CBC with 5-part differential' },
      { name: 'Thyroid Profile', price: 850, duration: 'Same day', description: 'Complete thyroid with antibodies' },
      { name: 'Ultrasound Abdomen', price: 1400, duration: '20 min', description: '4D color Doppler' },
    ]
  },
  {
    name: 'Navjeevan Hospital',
    address: { street: 'Khajrana Road, Khajrana', city: 'Indore', state: 'MP', pincode: '452016' },
    location: { type: 'Point', coordinates: [75.9156, 22.7023] },
    phone: '0731-2780000',
    email: 'info@navjeevanhospital.com',
    rating: 3.7,
    totalReviews: 34,
    isVerified: false,
    openTime: '09:00',
    closeTime: '18:00',
    tests: [
      { name: 'X-Ray Chest', price: 130, duration: '10 min', description: 'Chest radiograph' },
      { name: 'Blood CBC', price: 140, duration: 'Same day', description: 'Basic blood count' },
      { name: 'Thyroid Profile', price: 350, duration: 'Same day', description: 'T3, T4, TSH' },
      { name: 'Ultrasound Abdomen', price: 500, duration: '20 min', description: 'Basic abdominal scan' },
    ]
  },
  {
    name: 'Sankalp Hospital',
    address: { street: 'Palasia Square', city: 'Indore', state: 'MP', pincode: '452001' },
    location: { type: 'Point', coordinates: [75.8601, 22.7231] },
    phone: '0731-4100200',
    email: 'info@sankalpmed.com',
    rating: 4.2,
    totalReviews: 91,
    isVerified: true,
    openTime: '08:00',
    closeTime: '21:00',
    tests: [
      { name: 'MRI Brain', price: 4100, duration: '45 min', description: '1.5T MRI scan' },
      { name: 'X-Ray Chest', price: 270, duration: '10 min', description: 'Digital X-ray' },
      { name: 'Blood CBC', price: 200, duration: 'Same day', description: 'Complete blood count' },
      { name: 'CT Scan Abdomen', price: 3600, duration: '30 min', description: 'Contrast CT scan' },
      { name: 'Ultrasound Abdomen', price: 780, duration: '20 min', description: 'Abdominal ultrasound' },
      { name: 'Thyroid Profile', price: 520, duration: 'Same day', description: 'Thyroid function test' },
    ]
  },
  {
    name: 'Aastha Hospital',
    address: { street: 'Lasudia Mori, Dewas Naka', city: 'Indore', state: 'MP', pincode: '452010' },
    location: { type: 'Point', coordinates: [75.8234, 22.7456] },
    phone: '0731-2330100',
    email: 'info@aasthahospital.com',
    rating: 3.9,
    totalReviews: 48,
    isVerified: false,
    openTime: '08:30',
    closeTime: '19:30',
    tests: [
      { name: 'X-Ray Chest', price: 170, duration: '10 min', description: 'Standard chest X-ray' },
      { name: 'Blood CBC', price: 170, duration: 'Same day', description: 'CBC test' },
      { name: 'Ultrasound Abdomen', price: 580, duration: '20 min', description: 'Abdominal scan' },
      { name: 'Thyroid Profile', price: 420, duration: 'Same day', description: 'T3, T4, TSH' },
      { name: 'MRI Brain', price: 3400, duration: '45 min', description: '1.5T MRI' },
    ]
  }
]

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('Connected to MongoDB...')

    await Hospital.deleteMany({})
    console.log('Cleared existing hospitals')

    await Hospital.insertMany(hospitals)
    console.log(`Seeded ${hospitals.length} hospitals successfully!`)
    console.log('')
    console.log('Hospitals added:')
    hospitals.forEach((h, i) => {
      console.log(`  ${i + 1}. ${h.name} — ${h.tests.length} tests, Rating: ${h.rating}`)
    })

    mongoose.connection.close()
  } catch (err) {
    console.error('Seed error:', err.message)
    process.exit(1)
  }
}

seed()