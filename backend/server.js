// ================= IMPORTS =================
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// ================= APP =================
const app = express();

app.use(cors());
app.use(express.json());


// ================= MONGODB CONNECTION =================
mongoose.connect("mongodb://127.0.0.1:27017/financeDB")
.then(() => {
    console.log("MongoDB Connected Successfully");
})
.catch((err) => {
    console.log("MongoDB Connection Error:", err);
});


// ================= USER SCHEMA =================
const userSchema = new mongoose.Schema({

    email: String,

    password: String

});

const User = mongoose.model("User", userSchema);


// ================= TRANSACTION SCHEMA =================
const transactionSchema = new mongoose.Schema({

    email: String,

    amount: Number,

    category: String,

    type: String,

    date: String

});

const Transaction = mongoose.model("Transaction", transactionSchema);


// ================= ROUTES =================


// TEST ROUTE
app.get("/", (req, res) => {
    res.send("Server is running");
});


// ================= SIGNUP =================
app.post("/signup", async (req, res) => {

    try {

        const { email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {

            return res.json({
                success: false,
                message: "User already exists"
            });

        }

        const newUser = new User({
            email,
            password
        });

        await newUser.save();

        res.json({
            success: true,
            message: "Signup successful"
        });

    }
    catch (error) {

        res.json({
            success: false,
            message: error.message
        });

    }

});


// ================= LOGIN =================
app.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email, password });

        if (user) {

            res.json({
                success: true,
                message: "Login successful"
            });

        }
        else {

            res.json({
                success: false,
                message: "Invalid credentials"
            });

        }

    }
    catch (error) {

        res.json({
            success: false,
            message: error.message
        });

    }

});


// ================= ADD TRANSACTION =================
app.post("/addTransaction", async (req, res) => {

    try {

        const transaction = new Transaction(req.body);

        await transaction.save();

        res.json({
            success: true,
            message: "Transaction added"
        });

    }
    catch (error) {

        res.json({
            success: false,
            message: error.message
        });

    }

});


// ================= GET TRANSACTIONS =================
app.get("/getTransactions/:email", async (req, res) => {

    try {

        const transactions = await Transaction.find({
            email: req.params.email
        });

        res.json(transactions);

    }
    catch (error) {

        res.json([]);

    }

});


// ================= DELETE TRANSACTION =================
app.delete("/deleteTransaction/:id", async (req, res) => {

    try {

        await Transaction.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: "Transaction deleted"
        });

    }
    catch (error) {

        res.json({
            success: false,
            message: error.message
        });

    }

});


// ================= SERVER =================
const PORT = 5000;

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});