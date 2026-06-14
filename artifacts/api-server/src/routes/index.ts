import { Router, type IRouter } from "express";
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
import storageRouter from "./storage";
import notificationsRouter from "./notifications";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(groupsRouter);
router.use(participantsRouter);
router.use(expensesRouter);
router.use(balancesRouter);
router.use(paymentsRouter);
router.use(activityRouter);
router.use(commentsRouter);
router.use(dashboardRouter);
router.use(trendsRouter);
router.use(inviteRouter);
router.use(storageRouter);
router.use(notificationsRouter);

export default router;
