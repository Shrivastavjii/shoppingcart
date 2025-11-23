// const User = require('../models/User');
// const jwt = require('jsonwebtoken');

// // Create new user (signup)
// exports.createUser = async (req, res) => {
//   try {
//     const { username, email, password } = req.body;

//     // Validate input
//     if (!username || !email || !password) {
//       return res.status(400).json({ message: 'All fields required' });
//     }

//     // Check if user exists
//     const existingUser = await User.findOne({ 
//       $or: [{ username }, { email }] 
//     });

//     if (existingUser) {
//       return res.status(400).json({ message: 'User already exists' });
//     }

//     // Create new user
//     const user = new User({ username, email, password });
//     await user.save();

//     res.status(201).json({ 
//       message: 'User created successfully',
//       user: { id: user._id, username: user.username, email: user.email }
//     });
//   } catch (error) {
//     res.status(500).json({ message: 'Error creating user', error: error.message });
//   }
// };

// // Login user
// exports.loginUser = async (req, res) => {
//   try {
//     const { username, password } = req.body;

//     if (!username || !password) {
//       return res.status(400).json({ message: 'Username and password required' });
//     }

//     // Find user
//     const user = await User.findOne({ username });

//     if (!user) {
//       return res.status(401).json({ message: 'Invalid username/password' });
//     }

//     // Check password
//     const isPasswordValid = await user.comparePassword(password);

//     if (!isPasswordValid) {
//       return res.status(401).json({ message: 'Invalid username/password' });
//     }

//     // Generate token
//     const token = jwt.sign(
//       { userId: user._id },
//       process.env.JWT_SECRET,
//       { expiresIn: '24h' }
//     );

//     res.json({
//       message: 'Login successful',
//       token,
//       user: { id: user._id, username: user.username, email: user.email }
//     });
//   } catch (error) {
//     res.status(500).json({ message: 'Error logging in', error: error.message });
//   }
// };

// // Get all users
// exports.getAllUsers = async (req, res) => {
//   try {
//     const users = await User.find().select('-password');
//     res.json(users);
//   } catch (error) {
//     res.status(500).json({ message: 'Error fetching users', error: error.message });
//   }
// };

// // Get user by ID
// exports.getUserById = async (req, res) => {
//   try {
//     const user = await User.findById(req.params.id).select('-password');
//     if (!user) {
//       return res.status(404).json({ message: 'User not found' });
//     }
//     res.json(user);
//   } catch (error) {
//     res.status(500).json({ message: 'Error fetching user', error: error.message });
//   }
// };
// controllers/userController.js
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const HASH_SALT_ROUNDS = 10;

// Create new user (signup)
exports.createUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Basic validation
    if (!username || !email || !password) {
      return res.status(400).json({ message: 'All fields required' });
    }

    // Optional: simple email format check
    // const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // if (!emailRegex.test(email)) return res.status(400).json({ message: 'Invalid email' });

    // Check if user exists (username or email)
    const existingUser = await User.findOne({
      $or: [{ username }, { email }]
    });

    if (existingUser) {
      return res.status(409).json({ message: 'User with same username or email already exists' });
    }

    // Hash password before saving
    const hashedPassword = await bcrypt.hash(password, HASH_SALT_ROUNDS);

    // Create new user
    const user = new User({ username, email, password: hashedPassword });
    await user.save();

    return res.status(201).json({
      message: 'User created successfully',
      user: { id: user._id.toString(), username: user.username, email: user.email }
    });
  } catch (error) {
    console.error('createUser error:', error);

    // Handle Mongo duplicate key error (extra safety)
    if (error.code === 11000) {
      return res.status(409).json({ message: 'Duplicate field value', detail: error.keyValue });
    }

    // Validation error from Mongoose
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation error', errors: error.errors });
    }

    return res.status(500).json({ message: 'Error creating user', error: error.message });
  }
};

// Login user
exports.loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password required' });
    }

    // Find user
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ message: 'Invalid username/password' });
    }

    // Make sure comparePassword exists; if not, use bcrypt.compare
    let isPasswordValid = false;
    if (typeof user.comparePassword === 'function') {
      try {
        isPasswordValid = await user.comparePassword(password);
      } catch (err) {
        console.warn('comparePassword threw, falling back to bcrypt.compare', err);
        isPasswordValid = await bcrypt.compare(password, user.password);
      }
    } else {
      isPasswordValid = await bcrypt.compare(password, user.password);
    }

    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid username/password' });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      console.error('JWT_SECRET missing in environment');
      return res.status(500).json({ message: 'Server configuration error' });
    }

    // Generate token
    const token = jwt.sign({ userId: user._id.toString() }, secret, { expiresIn: '24h' });

    return res.json({
      message: 'Login successful',
      token,
      user: { id: user._id.toString(), username: user.username, email: user.email }
    });
  } catch (error) {
    console.error('loginUser error:', error);
    return res.status(500).json({ message: 'Error logging in', error: error.message });
  }
};

// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (error) {
    console.error('getAllUsers error:', error);
    res.status(500).json({ message: 'Error fetching users', error: error.message });
  }
};

// Get user by ID
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    console.error('getUserById error:', error);
    res.status(500).json({ message: 'Error fetching user', error: error.message });
  }
};
