const express = require("express");
const app = express();
const port = 8080;

const {PlaidClient, PlaidEnvironment} = require("plaid");
const {MongoClient} = require("mongodb");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");


app.use(express.json());


app.get("register", (req, res) => {
    res.sendFile(path.join(__dirname, "register.html"));
});

app.post("registerUser", (req, res) => {
    var client = new MongoClient("mongodb://127.0.0.1:27017/");

    client.connnect()
    .then(() => {
        var userData = req.body;

        var db = client.db("finance");
        var coll = db.collection("login");

        coll.insertOne(userData);
    })
    .catch((error) => {console.log(error)})
    .finally(() => {client.close()});
});


app.get("login", (req, res) => {
    res.sendFile(path.join(__dirname, "login.html"));
});


app.get("dashboard", (req, res) => {
    res.sendFile(path.join(__dirname, "dashboard.html"));
});


app.get("tvm", (req, res) => {
    res.sendFile(path.join(__dirname, "tvm.html"));
});


app.get("planner", (req, res) => {
    res.sendFile(path.join(__dirname, "planner.html"));
});


app.get("transactions", (req, res) => {
    res.sendFile(path.join(__dirname, "transactions.html"));
});


app.get("goals", (req, res) => {
    res.sendFile(path.join(__dirname, "goals.html"));
});


app.get("subscriptions", (req, res) => {
    res.sendFile(path.join(__dirname, "subscriptions.html"));
});


app.get("overview", (req, res) => {
    res.sendFile(path.join(__dirname, "overview.html"));
});


app.listen(port);