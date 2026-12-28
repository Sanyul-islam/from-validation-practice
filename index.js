const form = document.getElementById('form')
form.addEventListener('submit',(e)=>e.preventDefault())
function validateForm (){
    const name = document.getElementById('name').value.trim()
    const email = document.getElementById('email').value
    const password = document.getElementById('password').value
    const conPassword = document.getElementById('con-password').value
    const city = document.getElementById('city').value
    const male = document.getElementById('male').checked
    const female = document.getElementById('female').checked
    const agree = document.getElementById('agree').checked
    const disagree = document.getElementById('disagree').checked

    const nameErr = document.getElementById('name-err')
    const emailErr = document.getElementById('email-err')
    const passwordErr = document.getElementById('pass-err')
    const conPasswordErr = document.getElementById('conpass-err')
    const cityErr = document.getElementById('city-err')
    const genderErr = document.getElementById('gender-err')
    const permissionErr = document.getElementById('permission-err')
    
    nameErr.textContent = "" 
    emailErr.textContent = "" 
    passwordErr.textContent = ""
    conPasswordErr.textContent = "" 
    cityErr.textContent = "" 
    genderErr.textContent = ""
    permissionErr.textContent = "" 

    let isValid = true

    if (name == ""||/\d/.test(name)) {
        nameErr.textContent = "Please Enter Valid Name"
        isValid = false
    }
    if (email == "" || !email.includes('@') || !email.includes('.')) {
        emailErr.textContent = "Enter valid Email"
        isValid = false
    }
    if (password == "" || password.length < 6) {
        passwordErr.textContent = "Please add a password at least 6 characters"
        isValid = false
    }
    if (password !== conPassword) {
        conPasswordErr.textContent = "Password not match"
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
        permissionErr.textContent = "Please agree to the abvove information"
        isValid = false
    }
    if (disagree) {
        permissionErr.textContent = "Please agree to the abvove information"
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
    document.getElementById("name-err").textContent =""
    document.getElementById("email-err").textContent =""
    document.getElementById("password-err").textContent =""
    document.getElementById("con-password-err").textContent =""
    document.getElementById("city-err").textContent =""
    document.getElementById("gender-err").textContent =""
    document.getElementById('permission-err').textContent =""
}