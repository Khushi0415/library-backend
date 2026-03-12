const router = require("express").Router();
const ctrl = require("../controllers/bookController");

router.post("/", ctrl.addBook);
router.get("/", ctrl.getBooks);
router.get("/search", ctrl.searchBook);
router.get("/:id", ctrl.getBookById);
router.put("/:id", ctrl.updateBook);
router.delete("/:id", ctrl.deleteBook);

module.exports = router;