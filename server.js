const express = require('express');
const path = require('path');
const app = express();
app.use(express.static(path.join(__dirname, 'public')));
app.get('/health', (_req, res) => res.json({ ok: true, stage: 'camera-preview-only' }));
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Tony AI Camera Preview listening on ${port}`));
