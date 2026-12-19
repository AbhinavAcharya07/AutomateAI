import { app } from "../config/firebase.js";
import { getAuth } from "firebase-admin/auth";
import User from "../models/user.model.js";
import Jwt from "jsonwebtoken";

const isProd = process.env.NODE_ENV === "production";
const cookieOptions = {
  httpOnly: true,
  secure: isProd,
  sameSite: isProd ? "none" : "lax",
};

export const login = async (req, res) => {
  try {
    console.log("login request body", req.body);
    const { token: firebaseToken } = req.body;
    if (!firebaseToken) {
      return res.status(400).json({ message: "Token not found" });
    }

    const decoded = await getAuth(app).verifyIdToken(firebaseToken);
    
        console.log("1. firebase verified:", decoded.uid);

    const user = await User.findOneAndUpdate(
      {
        firebaseUid: decoded.uid,
      },
      {
        $set: {
          name: decoded.name,
          email: decoded.email,
          profilePicture: decoded.picture,
        },
        $setOnInsert: {
          firebaseUid: decoded.uid,
        },
      },
      {
        upsert: true,
        returnDocument: "after",
      },
    );

        console.log("2. user saved:", user._id);
            console.log("3. JWT secret exists:", !!process.env.JWT_SECRET_KEY);
    const token = await Jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "7d" },
    );
        console.log("4. jwt created");
    res.cookie("token", token, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

        console.log("5. Set-Cookie:", res.getHeader("Set-Cookie"));

    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({ message: `login error ${error}` });
  }
};

export const logout = async (req, res) => {
  try {
    res.clearCookie("token", {
      ...cookieOptions,
      maxAge: 0,
    });
    return res.status(200).json({ message: "logout succesfully" });
  } catch (error) {
    return res.status(500).json({ message: `logout error ${error}` });
  }
};

export const me = async(req,res)=>{
    try {
        const user = req.user;
        return res.status(200).json(user)
    } catch (error) {
        return res.status(500).json({message:`me error ${error}`})
    }
}
