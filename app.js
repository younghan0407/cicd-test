const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Npm OK');
});

const PORT = 3000;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}

module.exports = app;