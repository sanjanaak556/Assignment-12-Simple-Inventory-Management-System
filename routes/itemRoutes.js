const express = require("express")
const router = express.Router()
const itemCotroller = require("../controllers/itemController")

router.get('/', itemCotroller.getItems)
router.get('/:id', itemCotroller.getItemById)
router.post('/', itemCotroller.createItem)
router.put('/:id', itemCotroller.updateItem)
router.patch('/:id', itemCotroller.patchItem)
router.delete('/:id', itemCotroller.deleteItem)

module.exports = router