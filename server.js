
const express = require("express");
require("dotenv").config();
const  mongoose  = require("mongoose");
const routes = require("./routes/route");
const app = express();
app.use(express.json());

app.use((req,res,next)=> {
    console.log("path" + req.path +"method" + req.method);
    next();
});

app.get("/", (req, res) => {
    res.send('Hello World');
});

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    
    app.listen(process.env.PORT,()=>{
        console.log("Connected to database" + process.env.PORT);
    
});

})
.catch((error) => console.log(error));


app.use('/api/task', routes);