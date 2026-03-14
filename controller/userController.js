const fs = require("fs");
const file = "./users.json";

exports.createUser = (req,res) =>{
    //checks if username or password is empty
    if(!req.body.username || !req.body.password){
            return res.status(400).send("Missing info");
        }

    //gets all users from file
    const users = JSON.parse(fs.readFileSync(file));
    const user = users.find(u => 
        u.username === req.body.username
    )
    if(user){
        return res.status(400).send("Error user already exits");
    }

    const newUser ={
        id: (users.length != 0) ? users[users.length-1].id + 1 : 1,
        username: req.body.username,
        password: req.body.password
    }

    users.push(newUser);
    fs.writeFileSync(file, JSON.stringify(users,null, 2));
    res.status(201).json(newUser);
}


//udates username and/or password
exports.userUpdate = (req,res) =>{
    const {username, password, newUserName, newPassword } = req.body;

    const users = JSON.parse(fs.readFileSync(file));
    
    const user = users.find(u =>
            u.username == username && u.password == password
    );
    
    //if empty that means user entered wrong password or name
    if(!user){ return res.status(404).send("Error! username or password is incorrect!") }

    const oldname = user.username;
    const oldpassword = user.password;

    //checks if new username or password and updates it
    if(newUserName){ user.username = newUserName }
    if(newPassword){ user.password = newPassword }

    //save the updated user
    fs.writeFileSync(file, JSON.stringify(users,null,2));

    res.status(201).send(
                    `User information has been updated!\n
                     old username = ${oldname}\n
                     new username = ${newUserName}\n
                     old password = ${oldpassword}\n
                     new password = ${newPassword}`
    );
}

exports.deleteUsers = (req,res) =>{
    const {username, password} = req.body;

    const users = JSON.parse(fs.readFileSync(file));

    const userSelect = users.findIndex(u =>{
        u.username === username && u.password === password;
    })

    if(!userSelect){
        return res.status(404).send("Error! user could not be deleted");
    }

    const deletedUser = users.splice(userSelect, 1);

    fs.writeFileSync(file, JSON.stringify(users, null, 2));

    res.status(200).send(`User: ${deletedUser} has been deleted!`);
}

exports.loginUser = (req, res) =>{
    const {username, password} = req.body;

    if(!username || !password){
        return res.status(400).send("Please enter username AND password");
    }

    const users = JSON.parse(fs.readFileSync(file));

    const foundUser = users.find(u =>
        u.username === username && u.password === password
    )

    if(!foundUser){
        return res.status(404).send("Error! Username or password was not correct!");
    }

    return res.status(201).send(`User: ${username} has logged in!`);
}