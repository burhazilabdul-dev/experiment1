const express = require('express');
const app = express();
const PORT = 30000;
app.use(express.json());

app.get('/',(req,res) =>
{
    res.json({message:'hi this is zara!'});

});

app.post('/echo',(req,res) =>
{
    const body = req.body;
    res.json({received: body});
});
app.listen(PORT,() =>
{
    console.log(`Server running on http://localhost:${PORT}`);
});