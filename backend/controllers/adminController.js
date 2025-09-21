import bcrypt from "bcryptjs";
import User from "../models/User.js";

// ✅ Admin creates user
export const createUser = async (req, res) => {
  try {
    const { name, designation, postingState, postingDistrict, email, mobile, role } = req.body;

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "User already exists" });

    // generate default password = mobile last 4 digits + @123
    const tempPassword = mobile.slice(-4) + "@123";
    const hashedPassword = await bcrypt.hash(tempPassword, 10);

    const user = new User({
      name,
      designation,
      postingState,
      postingDistrict,
      email,
      mobile,
      role,
      password: hashedPassword,
    });

    await user.save();

    return res.json({
      message: "Official account created successfully",
      tempPassword,
    });
  } catch (err) {
    return res.status(500).json({ message: "Error creating user", error: err.message });
  }
};
