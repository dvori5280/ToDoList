const express = require('express');
const renderApi = require('@api/render-api');

const app = express();
const port = process.env.PORT || 3000;

renderApi.auth(process.env.RENDER_API_KEY);

app.get('/services', (req, res) => {
    renderApi.listServices({
        includePreviews: 'true',
        limit: '20'
    })
    .then(({ data }) => res.json(data))
    .catch(err => {
        console.error(err);
        res.status(500).json({ error: 'Failed to get services' });
    });
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});