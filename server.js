const app = require('./src/app');
const connectDB = require('./src/db/db')
require('dotenv').config();

const port = process.env.PORT || 3000;
connectDB();

app.listen(port, () => {
    console.log(`Server running on port ${port} `)
});




