import { Router, type IRouter } from "express";
import { requireAuth } from "../middlewares/requireAuth";
import healthRouter from "./health";
import authRouter from "./auth";
import groupsRouter from "./groups";
import participantsRouter from "./participants";
import expensesRouter from "./expenses";
import balancesRouter from "./balances";
import paymentsRouter from "./payments";
import activityRouter from "./activity";
import commentsRouter from "./comments";
import dashboardRouter from "./dashboard";
import trendsRouter from "./trends";
import inviteRouter from "./invite";
import storageRouter, { publicStorageRouter } from "./storage";
import notificationsRouter from "./notifications";

const router: IRouter = Router();

// Public routes — no authentication required
router.use(healthRouter);
router.use(authRouter);
router.use(publicStorageRouter);

// Protected routes — must be authenticated
const protectedRouter = Router();
protectedRouter.use(requireAuth);
protectedRouter.use(groupsRouter);
protectedRouter.use(participantsRouter);
protectedRouter.use(expensesRouter);
protectedRouter.use(balancesRouter);
protectedRouter.use(paymentsRouter);
protectedRouter.use(activityRouter);
protectedRouter.use(commentsRouter);
protectedRouter.use(dashboardRouter);
protectedRouter.use(trendsRouter);
protectedRouter.use(inviteRouter);
protectedRouter.use(storageRouter);
protectedRouter.use(notificationsRouter);

router.use(protectedRouter);

export default router;
