document.addEventListener("DOMContentLoaded",() =>{
    const form=document.getElementById("RegisterForm");
    form.addEventListener("submit",(e) => {
        e.preventDefault();
        let validationSucess=true;
       
        const namePattern=/^[A-Za-z\s]+$/;
        const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const passwordPattern=/^[A-Za-z0-9!@#$%*]{6,}$/;
        const phonePattern=/^[0-9]{10}$/;

        const username=document.getElementById("username");
        const email=document.getElementById("email");
        const phno=document.getElementById("phno");
        const password=document.getElementById("password");
        const cpassword=document.getElementById("cpassword");
        const checkbox=document.getElementById("terms");

        document.querySelectorAll(".error").forEach(clear => clear.textcontent="");
        //username
        if(!namePattern.test(username.value)){
            document.getElementById("usernameError").textContent="Username must contain only letters";
            validationSucess=false;
        }
        //email
        if(!emailPattern.test(email.value)){
            document.getElementById("emailError").textContent="Enter a valid Email Id";
            validationSucess=false;
        }
        //phone number
        if(!phonePattern.test(phno.value)){
            document.getElementById("phnoError").textContent="Phone number must be 10 digits";
            validationSucess=false;
        }
        //password
        if(!passwordPattern.test(password.value)){
            document.getElementById("passwordError").textContent="Password must be above 6 characters and include letters,numbers and special characters";
            validationSucess=false;
        }
        //cpasswrod
        if(password.value !== cpassword.value || cpassword.value ===""){
            document.getElementById("cpasswordError").textContent="Password do not match";
            validationSucess=false;
        }

        if(!checkbox.test(terms.value)){
            document.getElementById("checkboxError").textContent="You must agree before submission";
            validationSucess=false;
        }

        if(validationSucess){
            alert("Form Registered Successfully");
            form.result();
        }
        
        

    });
});
