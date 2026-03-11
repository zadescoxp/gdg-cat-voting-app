import e, { Router } from "express";
import { getImages, scrapeImages } from "../controllers/images.controller.js";

const imageRouter = Router();

imageRouter.get("/scrape", scrapeImages);
imageRouter.get("/get", getImages);

export default imageRouter;