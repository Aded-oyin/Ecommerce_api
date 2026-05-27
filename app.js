const express = require('express')
const app = express()
const fs = require('fs')

app.use(express.json())

const items = JSON.parse(
    fs.readFileSync('./data/items.json', 'utf-8')
);

// GET ALL ITEMS
app.get("/api/v1/items", (req, res) => {
    res.status(200).json({
        success: true,
        data: items
    });
});


// POST - CREATE NEW ITEM
app.post("/api/v1/items", (req, res) => {

    const newItem = {
        id: items.length + 1,
        ...req.body
    };

    items.push(newItem);

    fs.writeFileSync(
        './data/items.json',
        JSON.stringify(items, null, 2)
    );

    res.status(201).json({
        success: true,
        data: newItem
    });
});


// PUT - FULL UPDATE OF ITEM
app.put("/api/v1/items/:id", (req, res) => {

    const id = Number(req.params.id);

    const itemIndex = items.findIndex(item => item.id === id);

    if (itemIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Item not found"
        });
    }

    const updatedItem = {
        id: id,
        ...req.body
    };

    items[itemIndex] = updatedItem;

    fs.writeFileSync(
        './data/items.json',
        JSON.stringify(items, null, 2)
    );

    res.status(200).json({
        success: true,
        data: updatedItem
    });
});


// PATCH - PARTIAL UPDATE
app.patch("/api/v1/items/:id", (req, res) => {

    const id = Number(req.params.id);

    const item = items.find(item => item.id === id);

    if (!item) {
        return res.status(404).json({
            success: false,
            message: "Item not found"
        });
    }

    Object.assign(item, req.body);

    fs.writeFileSync(
        './data/items.json',
        JSON.stringify(items, null, 2)
    );

    res.status(200).json({
        success: true,
        data: item
    });
});


// DELETE ITEM
app.delete("/api/v1/items/:id", (req, res) => {

    const id = Number(req.params.id);

    const itemIndex = items.findIndex(item => item.id === id);

    if (itemIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Item not found"
        });
    }

    const deletedItem = items.splice(itemIndex, 1);

    fs.writeFileSync(
        './data/items.json',
        JSON.stringify(items, null, 2)
    );

    res.status(200).json({
        success: true,
        data: deletedItem
    });
});


// SERVER
app.listen(5000, () => {
    console.log("Server running on port 5000");
});

// app.get('/api/v1/items/:id', (req, res) =>{
//     console.log(req.params);

//     res.json("Hey Adedoyin")
    
// })






app.listen(3000, () => {
    console.log("server active!");
    
})