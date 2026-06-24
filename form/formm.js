function validateForm() {

  // ====== Get Values ======
  let name = document.getElementById("fullName").value.trim();
  let father = document.getElementById("fatherName").value.trim();
  let mother = document.getElementById("motherName").value.trim();
  let gender = document.getElementById("gender").value;
  let dob = document.getElementById("dob").value;
  let email = document.getElementById("email").value.trim();
  let mobile = document.getElementById("mobile").value.trim();
  let aadhaar = document.getElementById("aadhaar").value.trim();
  let pincode = document.getElementById("pincode").value.trim();
  let city = document.getElementById("city").value.trim();
  let state = document.getElementById("state").value.trim();
  let address1 = document.getElementById("address1").value.trim();
  let yearPassing = document.getElementById("yearPassing").value;
  let photo = document.getElementById("photo").files[0];

  // ====== NAME VALIDATION (only letters + space) ======
  let nameRegex = /^[A-Za-z ]{3,50}$/;
  if (!nameRegex.test(name)) {
    alert("Invalid Name (only letters, min 3 chars)");
    return false;
  }

  if (!nameRegex.test(father)) {
    alert("Invalid Father Name");
    return false;
  }

  if (!nameRegex.test(mother)) {
    alert("Invalid Mother Name");
    return false;
  }

  // ====== GENDER ======
  if (gender === "") {
    alert("Select Gender");
    return false;
  }

  // ====== DOB VALIDATION (not future date) ======
  let today = new Date().toISOString().split("T")[0];
  if (!dob || dob > today) {
    alert("Invalid Date of Birth");
    return false;
  }

  // ====== EMAIL ======
  let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Invalid Email");
    return false;
  }

  // ====== MOBILE (BD/IN style 10-11 digits) ======
  let mobileRegex = /^[0-9]{10,11}$/;
  if (!mobileRegex.test(mobile)) {
    alert("Invalid Mobile Number");
    return false;
  }

  // ====== AADHAAR (12 digits) ======
  let aadhaarRegex = /^[0-9]{12}$/;
  if (!aadhaarRegex.test(aadhaar)) {
    alert("Invalid Aadhaar Number");
    return false;
  }

  // ====== PINCODE (6 digits) ======
  let pinRegex = /^[0-9]{6}$/;
  if (!pinRegex.test(pincode)) {
    alert("Invalid PIN Code");
    return false;
  }

  // ====== ADDRESS ======
  if (address1.length < 10) {
    alert("Address too short");
    return false;
  }

  // ====== YEAR VALIDATION ======
  let currentYear = new Date().getFullYear();

if(yearPassing === ""){
    alert("Enter Year of Passing");
    return false;
}

if(yearPassing < 1980 || yearPassing > currentYear){
    alert("Invalid Year");
    return false;
}

  // ====== FILE VALIDATION (photo) ======
  if (!photo) {
    alert("Upload Photo Required");
    return false;
  }

  let allowedTypes = ["image/jpeg", "image/png"];
  if (!allowedTypes.includes(photo.type)) {
    alert("Only JPG/PNG allowed");
    return false;
  }

  if (photo.size > 2 * 1024 * 1024) {
    alert("File size must be less than 2MB");
    return false;
  }

  // ====== SUCCESS ======
  alert("Form Submitted Successfully!");
  return true;
}
if(city === ""){
    alert("City Required");
    return false;
}
if(state === ""){
    alert("State Required");
    return false;
}
if(document.getElementById("maritalStatus").value === ""){
    alert("Select Marital Status");
    return false;
}