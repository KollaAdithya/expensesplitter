import { Router, type IRouter } from "express";
import healthRouter from "./health";
import groupsRouter from "./groups";
import participantsRouter from "./participants";
import expensesRouter from "./expenses";
import balancesRouter from "./balances";

const router: IRouter = Router();

router.use(healthRouter);
router.use(groupsRouter);
router.use(participantsRouter);
router.use(expensesRouter);
router.use(balancesRouter);

export default router;
