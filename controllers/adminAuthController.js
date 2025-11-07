import Admin from "../models/Admin.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const adminLogin = async (req, res) => {
  const {  email,password } = req.body;
  const admin = await Admin.findOne({ email });
  console.log("email",admin)
  if (!admin) return res.status(400).json({ message: "Invalid not find credentials" });

  const isMatch = await bcrypt.compare(password, admin.password);
  console.log(admin.password)
  if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });
  console.log("Login attempt with:", req.body);
  console.log("Admin found:", admin);
  const token = jwt.sign({ id: admin._id }, process.env.SECRET_KEY, { expiresIn: "1d" });
  res.json({ token });
};
