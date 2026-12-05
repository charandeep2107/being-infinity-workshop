const users=[
    {
        "image":"john.png",
        "name":"John Snow",
        "gender":"Male",
    },
    {
        "image":"jane.png",
        "name":"Daenerys",
        "gender":"Female",
    }
]

var curid=0;

function toggleuser(){
if(curid==0)
    curid=1;
else
    curid=0;

const userImage=document.getElementById("user-image");
const userName=document.getElementById("user-name");
const userGender=document.getElementById("user-gender");

userImage.src=users[curid].image;
userName.innerText=users[curid].name;
userGender.innerText=users[curid].gender;
}

function randomuser(){

    fetch("https://randomuser.me/api")
    .then(function(res){
        return res.json()
    })
    .then(function(data){
        const userName = document.getElementById("user-name");
        const userGender = document.getElementById("user-gender");
        const userImage=document.getElementById("user-image");

        userName.innerText=data.results[0].name.first+" "+data.results[0].name.last;
        userGender.innerText=data.results[0].gender;
        userImage.src=data.results[0].picture.large;
    })
}
