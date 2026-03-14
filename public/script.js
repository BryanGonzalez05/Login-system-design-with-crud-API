
const logContainer = document.getElementById("login-container");
const regContainer = document.getElementById("register-container");

const logUholder = document.getElementById("logUholder");
const logPholder = document.getElementById("logPholder");

function switchToLog(){
    regContainer.classList.add("deactive");
    logContainer.classList.remove("deactive");
}
function switchToReg(){
    regContainer.classList.remove("deactive");
    logContainer.classList.add("deactive");
}

async function submitLogin(){
    const username = document.getElementById("logUser");
    const password = document.getElementById("logPass");
    
    const hasSpace = /\s/;
    logUholder.classList.remove("warning");
    logPholder.classList.remove("warning");

    if(username.value.trim() == "" && password.value.trim() ==""){
        logUholder.classList.add("warning");
        logPholder.classList.add("warning");
        return;
    }
    else if((hasSpace.test(username.value) || hasSpace.test(password.value))){
        alert("Error no spaces allowed");
        return;
    }
    else if(username.value.trim() == ""){
        logUholder.classList.add("warning");
        return;
    }
    else if(password.value.trim() == ""){
        logPholder.classList.add("warning");
        return;
    }
    else{

        try{
            const response = await fetch("http://localhost:5000/user/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({"username":username.value,"password":password.value})
            });

            const data = await response.text();

            if(response.ok){
                alert("login was successful!");
                console.log("login user", data);
            }
            else{
                alert("Error: users does not exits");
            }
        }
        catch(error){
            console.error("Fetch error:", error);
        }
    }
}

async function submitRegister(){
    const username = document.getElementById("regUser");
    const password = document.getElementById("regPass");
    const hasSpace = /\s/;

    if(username.value == "" && password.value == ""){
        alert("Username and password empty!");
        return;
    }
    else if(username.value == ""){
        alert("Error missing username");
        return;
    }
    else if(password.value == ""){
        alert("Error! missing password");
        return;
    }
    else if(hasSpace.test(username.value) || hasSpace.test(password.value)){
        alert("Error no spaces!");
        return;
    }
    else{

        try{
            const response = await fetch("http://localhost:5000/user/register", {
                method: "POST",
                headers:{
                    "Content-Type": "application/json"
                },
                body : JSON.stringify({"username":username.value, "password":password.value})
            });

            const data = await response.text();
            if(response.ok){
                alert("user has been registered");
                console.log(data);
            }
            else{
                console.log("error something went wrong")
                alert("user already exist");
            }
        }
        catch(error){
            console.error(error);
        }
    }
}

