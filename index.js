const form = document.getElementById('form')
form.addEventListener('submit',(e)=>e.preventDefault())

const nameInput = document.getElementById('name')
const emailInput = document.getElementById('email')
const numberInput = document.getElementById('number')
const passwordInput = document.getElementById('password')
const conPasswordInput = document.getElementById('con-password')
const maleInput = document.getElementById('male')
const femaleInput = document.getElementById('female')
const cityInput = document.getElementById('city')
const agreeInput = document.getElementById('agree')
const disagreeInput = document.getElementById('disagree')

// error field

const nameErr = document.getElementById('name-err')
const emailErr = document.getElementById('email-err')
const numberErr = document.getElementById('number-err')
const passwordErr = document.getElementById('pass-err')
const conPasswordErr = document.getElementById('conpass-err')
const cityErr = document.getElementById('city-err')
const genderErr = document.getElementById('gender-err')
const permissionErr = document.getElementById('permission-err')

nameErr.textContent = ""
emailErr.textContent = ""
numberErr.textContent = ""
passwordErr.textContent = ""
conPasswordErr.textContent = ""
cityErr.textContent = ""
genderErr.textContent = ""
permissionErr.textContent = ""

let isValid = true
nameInput.addEventListener("input",()=> {
    const name = nameInput.value.trim()
    if (name.length < 3 || name == "" || /\d/.test(name)) {
        nameErr.textContent = "Please Enter Valid Name"
        nameErr.style.color = "red"
        isValid = false
    } else {
        nameErr.textContent = "Valid"
        nameErr.style.color = "green"
    }

})
emailInput.addEventListener("input",()=>{
    const email = emailInput.value
    if (email !== "" && email.includes('@') && email.includes('.com')) {
        emailErr.textContent = "Valid"
        emailErr.style.color = "green"
    } else {
        emailErr.textContent = "Please Enter Valid Name"
        emailErr.style.color = "red"
        isValid = false
    }
})
numberInput.addEventListener("input",()=>{
    const number = numberInput.value.trim()
    if (/^(?:\+880|0)1\d{9}$/.test(number)) {
        numberErr.textContent = "Valid"
        numberErr.style.color = "green"
       
    } else if (number.length == 14 && number.includes("+880")) {
        numberErr.textContent = "Valid"
        numberErr.style.color = "green"
        
    }else {
        numberErr.textContent = "Please Enter Valid Number"
        numberErr.style.color = "red"
        isValid = false
    }
})
function checkpassword(){
const password = passwordInput.value
    
    if (password.length < 6) {
        passwordErr.textContent = "Please add a password at least 6 characters"
        passwordErr.style.color = "red"
        isValid = false
}else{
        passwordErr.textContent = "Valid"
        passwordErr.style.color = "green"
        isValid = false
}

}
function comparepassword() {
    const password = passwordInput.value
    const conpassword = conPasswordInput.value
    if (password == conpassword) {
        conPasswordErr.textContent = "Password match"
        conPasswordErr.style.color = "green"
        isValid = true
    } else if (password !== conpassword) {
        conPasswordErr.textContent = "Password not match"
        conPasswordErr.style.color = "red"
        isValid = false
    }
    else {
        conPasswordErr.textContent = "Re-Enter your password"
        conPasswordErr.style.color = "red"
        isValid = false
    }}
passwordInput.addEventListener("input", checkpassword)
conPasswordInput.addEventListener("input", comparepassword)
cityInput.addEventListener("input",()=>{
    const city = cityInput.value
    if (city) {
        cityErr.textContent = ""
    }
})
maleInput.addEventListener("input",()=>{
    const male = maleInput.checked
    if (male) {
        genderErr.textContent = ""
    }
})
femaleInput.addEventListener("input",()=>{
    const female = femaleInput.checked
    if (female) {
        genderErr.textContent = ""
    }
})
agreeInput.addEventListener("input",()=>{
    const agree = agreeInput.checked
    if (agree) {
        permissionErr.textContent = ""
    }
})

function submitForm (){
    const name = nameInput.value
    const email = emailInput.value
    const number = numberInput.value
    const password = passwordInput.value
    const city = cityInput.value
    const male = maleInput.checked
    const female = femaleInput.checked
    const agree = agreeInput.checked


    if(name == ""){
        nameErr.textContent = "Please Enter your Name"
        isValid = false
    }
    if(email == ""){
        emailErr.textContent = "Please Enter your email"
        isValid = false
    }
    if(number == ""){
        numberErr.textContent = "Please Enter your number"
        isValid = false
    }
    if(password == ""){
        passwordErr.textContent = "Please Enter your password"
        isValid = false
    }
    if (city == "") {
        cityErr.textContent = "Select your city"
        isValid = false
    }
    if (!male && !female) {
        genderErr.textContent = "Select your gender"
        isValid = false
    }
    if (!agree) {
        permissionErr.textContent = "Please agree to the above information"
        isValid = false
    }
    if (isValid) {
        alert('Form submitted successfully!')
        return true
    }else{
        return false
    }

}


function resetForm(){
    nameErr.textContent = ""
    emailErr.textContent = ""
    numberErr.textContent = ""
    passwordErr.textContent = ""
    conPasswordErr.textContent = ""
    cityErr.textContent = ""
    genderErr.textContent = ""
    permissionErr.textContent = ""
}