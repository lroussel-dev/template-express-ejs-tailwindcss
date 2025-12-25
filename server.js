// ANCHOR IMPORTS

const path = require("path");
const fs = require("fs");

const express = require("express");
const cors = require("cors");

const layoutMiddleware = require("./utils/layoutMiddleware");

// ANCHOR VARIABLES

const port = process.env.PORT || 3000;

// ANCHOR CONFIG

const app = express();
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(layoutMiddleware);

app.use(express.static('public', {
    setHeaders: (res, path) => {
        if (path.endsWith('.js')) {
            res.setHeader('Content-Type', 'application/javascript');
        }
    }
}));

// ANCHOR ROUTES

app.get("/", async (req, res) => {
    res.renderLayout('layout/base', {
        title: "Home",
        content: await res.renderPartial('index')
    });
});

// ANCHOR LISTENING

app.listen(port, () => {
    console.log(`\nServer listening on http://localhost:${port}`)
});
