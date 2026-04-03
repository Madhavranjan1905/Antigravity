const express = require('express');
const path = require('path');
const os = require('os');

const app = express();
const port = process.env.PORT || 3000;

// Serve static files from the cafe-website directory
app.use(express.static(path.join(__dirname, 'cafe-website')));

// API endpoint to get menu items
app.get('/api/menu', (req, res) => {
  res.json({
    categories: [
      {
        name: 'Brewed Awakenings',
        items: [
          { name: 'Espresso Con Panna', price: 4.00, desc: 'Double shot espresso topped with softly whipped cream' },
          { name: 'Vanilla Bean Pour-Over', price: 6.00, desc: 'Ethiopean beans slow-brewed with fresh Madagascar vanilla' },
          { name: 'Noir Mocha', price: 5.75, desc: 'Dark artisan cocoa melted smoothly into our signature espresso' }
        ]
      }
    ]
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'UP', time: new Date(), hostname: os.hostname() });
});

app.listen(port, () => {
  console.log(`Application successfully started and listening on port ${port}`);
});
