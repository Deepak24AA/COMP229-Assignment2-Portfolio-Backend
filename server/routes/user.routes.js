import express from "express";
import userCtrl from "../controllers/user.controller.js";

const router = express.Router();

router
  .route("/api/users")
  .post(userCtrl.create)
  .get(userCtrl.list);

router
  .route("/api/auth/signin")
  .post(userCtrl.signin);

router
  .route("/api/auth/signout")
  .get(userCtrl.signout);

router.param("userId", userCtrl.userByID);

router
  .route("/api/users/:userId")
  .get(userCtrl.read)
  .put(userCtrl.update)
  .delete(userCtrl.remove);

export default router;