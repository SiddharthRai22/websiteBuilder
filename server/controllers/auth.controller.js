import User from "../models/user.model.js";
import jwt from "jsonwebtoken";
import { isDbConnected } from "../config/db.js";
import { mockStore } from "../utils/mockStore.js";

const getJwtSecret = () => process.env.JWT_SECRET || "webgen-dev-secret";

const getCookieOptions = (req) => {
  const isHttps =
    req.secure || req.headers["x-forwarded-proto"] === "https";
  return {
    httpOnly: true,
    secure: isHttps,
    sameSite: isHttps ? "none" : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  };
};

export const googleAuth = async (req, res) => {
  try {
    const { name, email, avatar } = req.body;
    if (!email) {
      return res.status(400).json({
        message: "email is required",
      });
    }

    let user;
    if (isDbConnected()) {
      user = await User.findOne({ email });
      if (!user) {
        user = await User.create({ name, email, avatar });
      }
    } else {
      user = mockStore.findUserByEmail(email);
      if (!user) {
        user = mockStore.createUser({ name, email, avatar });
      }
    }

    const token = jwt.sign({ id: user._id }, getJwtSecret(), {
      expiresIn: "7d",
    });

    res.cookie("token", token, getCookieOptions(req));

    return res.status(200).json(user);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: `google auth error ${error}` });
  }
};

export const logOut = async (req, res) => {
  try {
    const isHttps =
      req.secure || req.headers["x-forwarded-proto"] === "https";
    res.clearCookie("token", {
      httpOnly: true,
      secure: isHttps,
      sameSite: isHttps ? "none" : "lax",
    });

    return res.status(200).json({ message: "logout successfully" });
  } catch (error) {
    return res.status(500).json({ message: `logout error ${error}` });
  }
};
