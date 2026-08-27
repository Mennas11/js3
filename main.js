let name= prompt("Please Enter your Full Name")

if(name==""){
  name= prompt("Please enter a valid name")
}
else{
   alert("Welcome "+ name);
    
}

let age= prompt("Please Enter your age")
let email= prompt("Please Enter your email")
let city= prompt("Please Enter your city")

/* Create a reusable part of your program that receives the user's name and age and
displays */

// static/statement/declarative

function userInfo(name , age){
    console.log("Name:" +name)
    if(age=="") {
        console.log("Age not provided" )
    }
    else{
        console.log("Age:" +age)
    }
}
userInfo(name, age );

/* Create another reusable part that receives the user's email and checks whether the user
entered an email or left it empty. */ 

function userEmail (email){ 

    if(email=="") {
        console.log("Email not provided" )
    }
    else{
        console.log("Email:" +email)
    }
}
userEmail(email)

//Create a reusable part that receives the user's city and displays it

function userCity (city){
    if (city == "") {
        console.log("City not Provided");
    }
    else{
        console.log("City:" + city)
    }
}

userCity(city);

// Create a part of the program that displays the complete profile

function userProfile (name, age, email, city){
    console.log("Name:" +name);
        if (age == "") {
        console.log("Age: Not Provided");
    }
    else {
        console.log("Age: " + age);
    }

    if (email == "") {
        console.log("Email: Not Provided");
    }
    else {
        console.log("Email: " + email);
    }

    if (city == "") {
        console.log("City: Not Provided");
    }
    else {
        console.log("City: " + city);
    }
}

userProfile(name, age, email, city);

/* Add a function that receives the user's name and another function, then uses the
second function to display a welcome message. */

function welcome(name) {
    console.log("Welcome " + name);
}

function userWelcome(name, callback) {
    callback(name);
}

userWelcome(name, welcome);

/* let name= prompt("Please Enter your Full Name")

if(name==""){
  name= prompt("Please enter a valid name")
}
else{
   alert("Welcome "+ name);
    
}

let age= prompt("Please Enter your age")
let email= prompt("Please Enter your email")
let city= prompt("Please Enter your city")

/* Create a reusable part of your program that receives the user's name and age and
displays */

// static/statement/declarative

function userInfo(name , age){
    console.log("Name:" +name)
    if(age=="") {
        console.log("Age not provided" )
    }
    else{
        console.log("Age:" +age)
    }
}
userInfo(name, age );

/* Create another reusable part that receives the user's email and checks whether the user
entered an email or left it empty. */ 

function userEmail (email){ 

    if(email=="") {
        console.log("Email not provided" )
    }
    else{
        console.log("Email:" +email)
    }
}
userEmail(email)

//Create a reusable part that receives the user's city and displays it

function userCity (city){
    if (city == "") {
        console.log("City not Provided");
    }
    else{
        console.log("City:" + city)
    }
}

userCity(city);

// Create a part of the program that displays the complete profile

function userProfile (name, age, email, city){
    console.log("Name:" +name);
        if (age == "") {
        console.log("Age: Not Provided");
    }
    else {
        console.log("Age: " + age);
    }

    if (email == "") {
        console.log("Email: Not Provided");
    }
    else {
        console.log("Email: " + email);
    }

    if (city == "") {
        console.log("City: Not Provided");
    }
    else {
        console.log("City: " + city);
    }
}

userProfile(name, age, email, city);

/* Add a function that receives the user's name and another function, then uses the
second function to display a welcome message. */

function welcome(name) {
    console.log("Welcome " + name);
}

function userWelcome(name, callback) {
    callback(name);
}

userWelcome(name, welcome);

/* Create a part of the program that runs immediately when the page starts and displays:
 Welcome to the User Prof */

 (function () {
    console.log("Welcome to the User Profile");
})();

/* Create another reusable part that receives the user's age and determines whether the
user entered a valid age.*/

function checkAge(age) {

    if (age == "") {
        console.log("Age not provided");
    }
    else if (age >= 18) {
        console.log("Valid age");
    }
    else {
        console.log("Invalid age");
    }

}

checkAge(age);