const express = require("express");
const app = express();
const cors = require("cors");

//used so local host can talk to any port
//prevents bugs if localhost is 5000 but app is listening to 3000
app.use(cors());

//allows for parse in json
app.use(express.json());

//allows express to have access to my frontend
app.use(express.static("public"));

//get the routes to the fuctions
const userRoutes = require("./routes/userRoute");
//uses on the link http/user and sends the respones to router
app.use("/user",userRoutes);

app.listen(5000, ()=>{
    console.log("Listening on port 5000");
})