import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import historyRouter from "./history";
import communityRouter from "./community";
import profileRouter from "./profile";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/auth", authRouter);
router.use("/history", historyRouter);
router.use("/community", communityRouter);
router.use("/profile", profileRouter);

export default router;
