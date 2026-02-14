const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const authRoute = require('./routes/auth.route');


const app = express();
app.use(cors());
app.use(bodyParser.json());

// Định tuyến
app.use('/api/auth', authRoute);


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});

