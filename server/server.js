import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// Root route for testing
app.get('/', (req, res) => {
  res.send('✅ Server is running!');
});

// Connect to MongoDB Atlas with explicit DB name
mongoose.connect(
  'mongodb+srv://cris:Emptech3pass!@cluster0.nmknjdm.mongodb.net/logicgatesolver'
)
.then(() => console.log('MongoDB connected ✅'))
.catch(err => console.error('MongoDB connection error:', err));

// User schema
const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  avatarUrl: String
});
const User = mongoose.model('User', UserSchema);

// History schema
const HistorySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  when: String,
  summary: String,
  createdAt: { type: Date, default: Date.now }
});
const History = mongoose.model('History', HistorySchema);

// In server.js temporarily
const testUser = new User({
  name: 'Test',
  email: 'test@example.com',
  password: '1234',
  avatarUrl: 'https://api.dicebear.com/6.x/croodles/png?seed=test&size=120'
});

testUser.save().then(u => console.log('User saved', u)).catch(err => console.error(err));

// SIGNUP
app.post('/signup', async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email already registered.' });

    const seed = email || Date.now().toString();
    const avatarUrl = `https://api.dicebear.com/6.x/croodles/png?seed=${encodeURIComponent(seed)}&size=120`;

    const newUser = new User({ name, email, password, avatarUrl });
    await newUser.save();
    res.json({ message: 'Signup successful', user: newUser });
  } catch (err) {
    res.status(500).json({ message: 'Error creating account' });
  }
});

// LOGIN
app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user || user.password !== password)
      return res.status(400).json({ message: 'Invalid credentials' });
    res.json({ message: 'Login successful', user });
  } catch (err) {
    res.status(500).json({ message: 'Error logging in' });
  }
});

// SAVE HISTORY
app.post('/history', async (req, res) => {
  const { userId, when, summary } = req.body;
  try {
    const userExists = await User.findById(userId);
    if (!userExists) return res.status(400).json({ message: 'Invalid user ID' });

    const newHistory = new History({ userId, when, summary });
    await newHistory.save();
    res.json({ message: 'History saved successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error saving history' });
  }
});

// GET HISTORY
app.get('/history/:userId', async (req, res) => {
  const { userId } = req.params;
  try {
    const history = await History.find({ userId }).sort({ createdAt: -1 });
    res.json(history);
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving history' });
  }
});

// CLEAR HISTORY
app.delete('/history/:userId', async (req, res) => {
  const { userId } = req.params;
  try {
    await History.deleteMany({ userId });
    res.json({ message: 'History cleared successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error clearing history' });
  }
});

app.listen(3000, () => console.log('✅ Server running on http://localhost:3000'));
