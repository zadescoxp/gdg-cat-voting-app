import { Router } from "express";
import { getTopVotes, voteController } from "../controllers/votes.controller.js";

const voteRouter = Router();

voteRouter.post("/:id", voteController);
voteRouter.get("/top", getTopVotes);

export default voteRouter;