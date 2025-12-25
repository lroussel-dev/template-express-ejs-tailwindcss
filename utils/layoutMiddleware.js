// layoutMiddleware.js
const ejs = require('ejs');
const path = require('path');

module.exports = function(req, res, next) {
    // Fonction pour rendre un layout
    res.renderLayout = function(layout, options) {
        options = options || {};

        // Si main est une Promise, on l'attend
        if (options.main && typeof options.main.then === 'function') {
            options.main.then(content => {
                options.main = content;
                res.render(layout, options);
            }).catch(err => {
                console.error(err);
                res.status(500).send('Erreur de rendu');
            });
        } else {
            res.render(layout, options);
        }
    };

    // Fonction pour rendre un partiel
    res.renderPartial = function(partialPath, options) {
        options = options || {};
        const fullPath = path.join(__dirname, '../views', partialPath + '.ejs');
        return ejs.renderFile(fullPath, options);
    };

    next();
};