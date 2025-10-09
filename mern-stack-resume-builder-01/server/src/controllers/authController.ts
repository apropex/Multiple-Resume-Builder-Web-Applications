import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import _env from "../config";
import { User } from "../models/User";
import catchAsync from "../utils/catchAsync";
import joinString from "../utils/joinString";
import response from "../utils/response";

const generateToken = (userId: string) =>
  jwt.sign({ id: userId }, _env.jwt_secret, { expiresIn: "7d" });

// USER REGISTRATION FUNCTION
export const registerUser = catchAsync(async (req, res) => {
  const { name, email, password, profileImageUrl } = req.body;

  let user = await User.findOne({ email });
  if (user) return res.status(400).json({ message: "User already exists" });

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  user = await User.create({
    name,
    email,
    password: hashedPassword,
    profileImageUrl,
  });

  user.toObject();

  response(res, 201, { ...user, token: generateToken(user._id as string) });
});

// USER LOGIN FUNCTION
export const loginUser = catchAsync(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("password");
  if (!user) return response(res, 401, { message: "Invalid credentials" });

  const { password: hashedPass, ...rest } = user;

  const isValid = await bcrypt.compare(password, hashedPass || "");

  if (!isValid) throw new Error("Invalid credentials");

  response(res, 200, { user: rest, token: generateToken(user._id as string) });
});

// GET USER PROFILE FUNCTION
export const getUserProfile = catchAsync(async (req, res) => {
  //   const user = await User.findById(req.user?.id);
  //   if (!user) return response(res, 404, { message: "User not found" });
  response(res, 200, req.user);
});

// UPLOAD IMAGE CONTROLLER
export const uploadImage = catchAsync(async (req, res) => {
  const { file, protocol, get } = req;

  if (!file) return response(res, 400, { message: "File not found" });
  const imageUrl = joinString(
    protocol,
    "://",
    get("host") || "",
    "/uploads/",
    file.filename
  );
  response(res, 200, { imageUrl });
});
