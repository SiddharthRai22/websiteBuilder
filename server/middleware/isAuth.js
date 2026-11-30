import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import { isDbConnected } from "../config/db.js";
import { mockStore } from "../utils/mockStore.js";

const getJwtSecret = () => process.env.JWT_SECRET || "webgen-dev-secret";

const isAuth = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ message: "token not found" });
    }
    const decoded = jwt.verify(token, getJwtSecret());
    if (isDbConnected()) {
      req.user = await User.findById(decoded.id);
    } else {
      req.user = mockStore.findUserById(decoded.id);
    }
    if (!req.user) {
      return res.status(401).json({ message: "user not found" });
    }
    next();
  } catch {
    return res.status(401).json({ message: "token not found" });
  }
};

export default isAuth;