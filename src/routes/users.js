const express = require("express");
const router = express.Router();

const supabase = require("../config/supa");

// GET
router.get('/users', async (req, res) => {
    const { data, error } = await supabase
    .from('users')
    .select('*');

    if (error) {
        return res.status(500).json({ error: error.message });
    }

    console.log("Listed all Users");
    return res.status(200).json(data);
});

// GET NAME

router.get('/users/:name', async (req, res) => {
    const { name } = req.params;

    const { data, error } = await supabase
        .from('users')
        .select('*')
        .ilike('name', `%${name}%`);

    if (error) {
        return res.status(500).json({
            error: error.message
        });
    }

    if (!data || data.length === 0) {
        return res.status(404).json({
            message: "No users found with this name"
        });
    }

    return res.status(200).json(data);
});

// POST
router.post('/users', async (req, res) => {
    try {
        const { name, email, password, user_function } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Name, email and password are required"
            });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                message: "Invalid email format"
            });
        }

        if (typeof password !== 'string' || password.length < 8) {
            return res.status(400).json({
                message: "Password must have at least 8 characters"
            });
        }

        const { data: authData, error: authError } =
            await supabase.auth.admin.createUser({
                email: email.trim(),
                password,
                email_confirm: false
            });

        if (authError) {
            return res.status(400).json({
                error: authError.message
            });
        }

        const { data, error } = await supabase
            .from('users')
            .insert({
                id: authData.user.id,
                name: name.trim(),
                email: email.trim(),
                user_function: user_function || null
            })
            .select()
            .single();

        if (error) {
            await supabase.auth.admin.deleteUser(authData.user.id);

            return res.status(500).json({
                error: "Failed to create user profile"
            });
        }

        return res.status(201).json({
            message: "User created successfully",
            user: data
        });

    } catch (error) {
        console.error("Error creating user:", error);

        return res.status(500).json({
            error: "Internal server error"
        });
    }
});

// PUT

router.put('/users/:name', async (req, res) => {

    const { name, description, email, user_function } = req.body;

    const { data, error } = await supabase
        .from('users')
        .update({
            name,
            description,
            email,
            user_function
        })
        .eq('name', req.params.name)
        .select()
        .maybeSingle();

    if (error) {
        return res.status(500).json({ error: error.message });
    }

    if (!data) {
        return res.status(404).json({
            message: "User Not Found!"
        });
    }

    return res.status(200).json(data);
});

// DELETE
router.delete('/users/:id', async (req, res) => {
    const { data, error } = await supabase
        .from('users')
        .delete()
        .eq('id', req.params.id)
        .select()

        if (error) {
            return res.status(500).json({ error: error.message });
        }

        if (!data || data.length === 0) {
            return res.status(404).json({
                message: "User Not Found!"
            });
        }

        console.log("Deleted user: " + req.params.name);
        return res.status(200).json({
            message: "User Deleted"
        });

});

module.exports = router;