const express = require("express");
const app = express();
const port = 8080;

const {MongoCliennt} = require("mongodb");
const fs = require("fs");
const path = require("path");

app.get("register", (req, res) => {
    res.sendFile(path.join(__dirname, "register.html"));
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