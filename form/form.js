let name = document.getElementByID("fullName").value.trim();
if (name=""){
    alert("Full Name required");
    return false;
}
let namePattern =/^[A-Za-z]+$/;
if(!namePattern.test(name)){
    alert("name must contain letters only");
    return false;
}
let father =document.getElementByI("fatherName").value.trim();
if(father=""){
    alert("Father nae required");
    return false;
}

let gender=
docuent.getElementById("gender").value;
if(gender=""){
    alert("select gender");
    return false;
}

let mobile=
document.getElementById("mobile").value;
if(mobile=""){
    alert("mobile required");
    return false;
}
let mobilePattern=/^[0-9]+$/;
if(!mobilePattern.test(mobile)){
    alert("Numbers only");
    return false;
}

let email =document.getElementById("email").value;
let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if(
   email.indexOf("@")==-1 ||
   email.indexOf(".")==-1
){
   alert("Invalid Email");
   return false;
}
let dob=document.getElementById('dob').value;

let today = new Date();
let birthDate = new Date(dob);

if(birthdate>today){
    alert("Invalid DOB")
}
let pin=document.getElementById("pincode").value;
let (pin.length!=6){
    alert("pin code must 6 digits");
    return false;
}
let year=document.getElementById("year passing").value;
if(year.length!=4){
    alert("valid year");
    return false;
}