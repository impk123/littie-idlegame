
require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3300;
const cors = require('cors');


const { readdirSync } = require('fs');


app.use(cors());
app.use(express.json());

// Debug log: log every request body
app.use((req, res, next) => {
    console.log(`➡️  [${req.method}] ${req.originalUrl} body:`, req.body);
    next();
});


// Auto load route files
readdirSync('./src/routes').map((routeFile) => {
    const routeName = routeFile.replace(/\.js$/, '');
    app.use(`/api/${routeName}`, require('./src/routes/' + routeFile));
    console.log(`✅ Route loaded: /api/${routeName}`);
});


// Error handler middleware (JSON response)
app.use((err, req, res, next) => {
    console.error('❌ Error:', err);
    res.status(err.status || 500).json({
        error: true,
        message: err.message || 'Internal Server Error'
    });
});

// ✅ ต้องใช้ server.listen (ไม่ใช่ app.listen)
app.listen(port, () => {
    console.log(`🚀 Server running on port ${port}`);
})