import User from "../models/user.model.js";
import extend from "lodash/extend.js";
import errorHandler from "./error.controller.js";
import jwt from "jsonwebtoken";
import config from "../../config/config.js";

const create = async (req, res) => {
  const user = new User(req.body);

  try {
    await user.save();

    return res.status(200).json({
      message: "Successfully signed up!",
    });
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

const signin = async (req, res) => {
  try {
    const user = await User.findOne({
      email: req.body.email,
    });

    if (!user) {
      return res.status(401).json({
        error: "User not found.",
      });
    }

    if (!user.authenticate(req.body.password)) {
      return res.status(401).json({
        error: "Incorrect password.",
      });
    }

    const token = jwt.sign(
      {
        _id: user._id,
        role: user.role,
      },
      config.jwtSecret,
      {
        expiresIn: "1h",
      }
    );

    return res.status(200).json({
      message: "Sign in successful.",
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

const signout = (req, res) => {
  return res.status(200).json({
    message: "Signed out successfully.",
  });
};

const list = async (req, res) => {
  try {
    const users = await User.find().select(
      "name email role updated created"
    );

    return res.json(users);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

const userByID = async (req, res, next, id) => {
  try {
    const user = await User.findById(id);

    if (!user) {
      return res.status(400).json({
        error: "User not found",
      });
    }

    req.profile = user;
    next();
  } catch (err) {
    return res.status(400).json({
      error: "Could not retrieve user",
    });
  }
};

const read = (req, res) => {
  req.profile.hashed_password = undefined;
  req.profile.salt = undefined;

  return res.json(req.profile);
};

const update = async (req, res) => {
  try {
    let user = req.profile;

    user = extend(user, req.body);
    user.updated = Date.now();

    await user.save();

    user.hashed_password = undefined;
    user.salt = undefined;

    return res.json(user);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

const remove = async (req, res) => {
  try {
    const user = req.profile;
    const deletedUser = await user.deleteOne();

    deletedUser.hashed_password = undefined;
    deletedUser.salt = undefined;

    return res.json(deletedUser);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

export default {
  create,
  signin,
  signout,
  userByID,
  read,
  list,
  remove,
  update,
};