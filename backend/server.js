const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors()); 
app.use(express.json());

const MONGO_URI = 'mongodb+srv://marianahuchko_db_user:UTovOBc6BBBdIRvz@cluster0.m9f5icg.mongodb.net/?appName=Cluster0';

mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ Підключено до MongoDB!'))
  .catch(err => console.error('Помилка підключення:', err));


const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, required: true } // 'ADMIN', 'DOCTOR', 'PATIENT'
});
const User = mongoose.model('User', UserSchema);


app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  
  try {
    const user = await User.findOne({ username, password });
    if (!user) {
      return res.status(401).json({ message: 'Невірний логін або пароль' });
    }
    res.json({ id: user._id, username: user.username, role: user.role });
  } catch (error) {
    res.status(500).json({ message: 'Помилка сервера' });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Сервер працює на порту ${PORT}`);
});