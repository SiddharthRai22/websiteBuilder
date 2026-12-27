import express from "express"
import isAuth from "../middleware/isAuth.js"
import { renameWebsite } from "../controllers/website.controllers.js"
import { changes, deploy, generateWebsite, getAll, getBySlug, getWebsiteById } from "../controllers/website.controllers.js"

const websiteRouter = express.Router()

websiteRouter.post("/generate", isAuth, generateWebsite)
websiteRouter.post("/update/:id", isAuth, changes)
websiteRouter.patch("/rename/:id", isAuth, renameWebsite)
websiteRouter.get("/get-by-id/:id", isAuth, getWebsiteById)
websiteRouter.get("/get-all", isAuth, getAll)
websiteRouter.get("/deploy/:id", isAuth, deploy)
websiteRouter.get("/get-by-slug/:slug", getBySlug)

export default websiteRouter
