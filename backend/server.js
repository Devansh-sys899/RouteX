const express = require("express");
const cors = require('cors');
const applicationRouter = require('./routes/applicationRoutes');
const documentRouter = require('./routes/documentRoutes');
const app = express();
const PORT = 8000;

app.use(express.json());
app.use(cors());
app.use('/uploads', express.static('uploads'));
app.use('/api/applications', applicationRouter);
app.use('/api/', documentRouter);

app.get('/', (req,res) => {
    res.send("This is homepage")
})
app.listen(PORT, () => console.log('Server is listening on the port'));
