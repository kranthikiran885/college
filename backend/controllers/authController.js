const User = require("../models/User")
const jwt = require("jsonwebtoken")

exports.register = async (req, res) => {
  try {
    const { email, password, role, name, phone } = req.body

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ error: "Email already registered" })
    }

    const user = new User({
      email,
      password,
      role,
      name,
      phone,
    })

    await user.save()

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || "secret_key", {
      expiresIn: "7d",
    })

    res.status(201).json({
      message: "User registered successfully",
      token,
      user: { id: user._id, email: user.email, role: user.role, name: user.name },
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.login = async (req, res) => {
  try {
    const { email, password, role } = req.body

    const user = await User.findOne({ email, role })
    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" })
    }

    const isPasswordValid = await user.comparePassword(password)
    if (!isPasswordValid) {
      return res.status(401).json({ error: "Invalid credentials" })
    }

    user.lastLogin = new Date()
    await user.save()

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || "secret_key", {
      expiresIn: "7d",
    })

    res.json({
      message: "Login successful",
      token,
      user: { id: user._id, email: user.email, role: user.role, name: user.name },
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password")
    res.json(user)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

exports.updateProfile = async (req, res) => {
  try {
    const { name, phone, darkMode, notifications, biometricEnabled } = req.body
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, phone, darkMode, notifications, biometricEnabled, updatedAt: new Date() },
      { new: true },
    ).select("-password")

    res.json({ message: "Profile updated", user })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
