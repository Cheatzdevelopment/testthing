const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

const DATA_FILE = path.join(__dirname, 'products.json');

// Helper: Read from JSON
const readData = () => {
    const data = fs.readFileSync(DATA_FILE);
    return JSON.parse(data);
};

// Helper: Write to JSON
const writeData = (data) => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

// GET: Load all products
app.get('/api/products', (req, res) => {
    res.json(readData());
});

// POST: Add new product
app.post('/api/products', (req, res) => {
    const products = readData();
    const newProduct = { id: Date.now(), ...req.body };
    products.push(newProduct);
    writeData(products);
    res.status(201).json(newProduct);
});

// DELETE: Remove product
app.delete('/api/products/:id', (req, res) => {
    const products = readData();
    const filtered = products.filter(p => p.id != req.params.id);
    writeData(filtered);
    res.send({ message: "Deleted" });
});

app.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));
// ... (previous code same as before)

// UPDATE: Edit existing product
app.put('/api/products/:id', (req, res) => {
    let products = readData();
    const index = products.findIndex(p => p.id == req.params.id);
    if (index !== -1) {
        products[index] = { ...products[index], ...req.body };
        writeData(products);
        res.json(products[index]);
    } else {
        res.status(404).send("Product not found");
    }
});

// ... (rest of the file)