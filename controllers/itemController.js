let items = [
    { id: 1, name: "Laptop", quantity: 5 },
    { id: 2, name: "Mouse", quantity: 20 },
    { id: 3, name: "Keyboard", quantity: 15 },
    { id: 4, name: "Monitor", quantity: 7 },
    { id: 5, name: "USB Cable", quantity: 30 }
]

// Get all items (GET)
exports.getItems = (req, res) => {
    res.status(200).json(items)
}

// Get single item by ID (GET)
exports.getItemById = (req, res) => {
    const { id } = req.params
    const item = items.find(i => i.id === parseInt(id))

    if (!item) {
        return res.status(404).json({ message: "Item not found" })
    }
    res.json(item)
}

// Add new item (POST)
exports.createItem = (req, res) => {
    const newItem = {
        id: items.length + 1, name: req.body.name, quantity: req.body.quantity
    }
    items.push(newItem)
    res.status(201).json({ message: "Item added successfully", item: newItem })
}

// Update item fully (PUT)
exports.updateItem = (req, res) => {
    const { id } = req.params
    const upitem = items.find(i => i.id === parseInt(id))
    if (!upitem) {
        return res.status(404).json({ message: "Item not found" })
    }
    upitem.name = req.body.name
    upitem.quantity = req.body.quantity
    res.json({ message: "Item updated successfully", item: upitem })
}

// Update item partially (PATCH)
exports.patchItem = (req, res) => {
    const { id } = req.params
    const upitem = items.find(i => i.id === parseInt(id))
    if (!upitem) {
        return res.status(404).json({ message: "Item not found" })
    }
    if (req.body.name !== undefined)
        upitem.name = req.body.name
    if (req.body.quantity !== undefined)
        upitem.quantity = req.body.quantity
    res.json({ message: "Item partially updated successfully", item: upitem })
}

// Delete item (DELETE)
exports.deleteItem = (req, res) => {
    const { id } = req.params
    const index = items.findIndex(i => i.id === parseInt(id))
    if (index === -1)
        return res.status(404).json({ message: "Data not found" })
    const deletedItem = items.splice(index, 1)
    res.status(200).json({ message: "Item deleted successfully", item: deletedItem })
}