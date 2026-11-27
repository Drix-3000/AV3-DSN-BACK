const express = require("express");
const router = express.Router();

const supabase = require("../config/supa");

// GET
router.get('/products', async (req, res) => {
    const { data, error } = await supabase
        .from('products')
        .select('*');

    if (error) {
        return res.status(500).json({ error: error.message });
    }

    console.log("Listed all products");
    return res.status(200).json(data);
});

// GET - ID
router.get('/products/:id', async (req, res) => {
    console.log("ID = " + req.params.id);

    const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', req.params.id)
        .maybeSingle();

    if (error) {
        return res.status(500).json({ error: error.message });
    }

    if (!data) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    return res.status(200).json(data);
});

// POST
router.post('/products', async (req, res) => {
    const { name, description, price } = req.body;

    const { data, error } = await supabase
        .from('products')
        .insert({
            name,
            description,
            price
        })
        .select()
        .single();

    if (error) {
        return res.status(500).json({ error: error.message });
    }

    console.log("Created: " + name);
    return res.status(201).json(data);
});

// PUT
router.put('/products/:id', async (req, res) => {
    const { name, description, price } = req.body;

    const { data, error } = await supabase
        .from('products')
        .update({
            name,
            description,
            price
        })
        .eq('id', req.params.id)
        .select()
        .maybeSingle();

    if (error) {
        return res.status(500).json({ error: error.message });
    }

    if (!data) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    return res.status(200).json(data);
});

// DELETE
router.delete('/products/:id', async (req, res) => {
    const { data, error } = await supabase
        .from('products')
        .delete()
        .eq('id', req.params.id)
        .select();

    if (error) {
        return res.status(500).json({ error: error.message });
    }

    if (!data || data.length === 0) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    console.log("Deleted: " + req.params.id);
    return res.status(200).json({
        message: "Product deleted successfully"
    });
});

module.exports = router;