const express = require("express");
const app = express();
const port = process.env.PORT || 3000;



app.use(express.static("frontend"));
app.use(express.json());

let newUserId=3;
const users=[
        {
        "id":1,
        "image":"john.png",
        "name":"John Snow",
        "gender":"Male",
    },
    {
        "id":2,
        "image":"jane.png",
        "name":"Daenerys",
        "gender":"Female",
    }

]

app.get("/api/users", function(req, res){

    if(users.length==0){
        res.status(200).json({"message":"No users found"});
    }
    res.status(200).json(users);
});

app.get("/api/users/randomuser", function(req, res){
    var randomIndex=Math.floor(Math.random()*users.length);
    res.status(200).json(users[randomIndex]);
});

function findIndex(id){
    for(var i=0;i<users.length;i++){
        if(users[i].id===id){
            return i;
        }
    }
    return -1;
}

app.get("/api/users/:id", function(req, res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index==-1){
        res.status(404).json({"message":"User not found"});
    }
    res.status(200).json(users[index]);

    
});

app.post("/api/users", function(req,res){


    if(!req.body.name){
        res.status(400).json({"message":"Name is required"});
    }
    if(!req.body.gender){
        res.status(400).json({"message":"Gender is required"});
    }
    if(!req.body.image){
        res.status(400).json({"message":"Image is required"});
    }
    const newUser={
        "id":newUserId++,
        "name":req.body.name,
        "gender":req.body.gender,
        "image":req.body.image
}
users.push(newUser);
res.status(201).json(newUser);
});

app.patch("/api/users/:id", function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index==-1){
        res.status(404).json({"message":"User not found"});
    }
    if(req.body.name){
        users[index].name=req.body.name;
    }
    if(req.body.gender){
        users[index].gender=req.body.gender;
    }
    if(req.body.image){
        users[index].image=req.body.image;
    }
    res.status(200).json({
        "message":"User updated successfully",
        "user":users[index]
});
});

app.delete("/api/users/:id", function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index==-1){
        res.status(404).json({"message":"User not found"});
    }
    users.splice(index,1);
    res.status(200).json({"message":"User deleted successfully"});
});




app.listen(port, function() {
  console.log("Server is running on http://localhost:"+port);
});