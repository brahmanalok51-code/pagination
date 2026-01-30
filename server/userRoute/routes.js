const express = require("express")
const router = express.Router()
const controller = require("../controller/userController")

router.get("/getData", controller.getData)
router.get("/read", controller.read)


module.exports = router