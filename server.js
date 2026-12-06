const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const phoneOsint = require('./api/phone-osint');
app.all('/api/phone-osint', phoneOsint);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Phone OSINT Platform running on http://localhost:${PORT}`));
