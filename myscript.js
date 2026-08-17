function checkpassword(){
    let val  =   document.getElementById("pass").value;
    let eye  =   document.getElementById("eye");
    let bar  =   document.getElementById("bar");
    let text =   document.getElementById("text");

    let len  =   document.getElementById("len"); 
    let upper  =   document.getElementById("upper"); 
    let lower  =   document.getElementById("lower"); 
    let num  =   document.getElementById("num"); 
    let sym  =   document.getElementById("sym");

    let btn  = document.getElementById("btn"); 

    let strength = 0;

    if(val.length > 0){
       eye.innerText = "Show"; 
    }

    if(val.length >= 8){
        len.className = "valid";
        strength++;
    }
    else{
        len.className = "invalid";
    }

    if(val.match(/[A-Z]/)){   //   [A-Z]
        upper.className = "valid";
        strength++;
    }
    else{
        upper.className = "invalid";
    }

    if(val.match(/[a-z]/)){
        lower.className = "valid";
        strength++;
    }
    else{
        lower.className = "invalid";
    }

    if(val.match(/[0-9]/)){
        num.className = "valid";
        strength++;
    }
    else{
        num.className = "invalid";
    }

    if(val.match(/[@$%*?&^!#~]/)){
        sym.className = "valid";
        strength++;
    }
    else{
        sym.className = "invalid";
    }

    if(val.length === 0){
        text.innerText = "Strength";
        btn.disabled = true;
        btn.classList.remove("active");
    }
    else if(strength <= 2){
        bar.style.width = "35%";
        bar.style.background = "red";
        text.innerText = "Weak 😢"
        btn.disabled = true;
        btn.classList.remove("active");
    }
    else if(strength <= 4){
        bar.style.width = "77%";
        bar.style.background = "orange";
        text.innerText = "Medium 😐";
        btn.disabled = true;
        btn.classList.remove("active");
    }
    else{
        bar.style.width = "100%";
        bar.style.background = "limegreen";
        text.innerText = "Strong 💪";
        btn.disabled = false;
        btn.classList.add("active");
    }

}

function togglepassword(){
    let input = document.getElementById("pass");
    let eye = document.getElementById("eye");

    if(input.type === "password"){
        input.type = "text";
        eye.innerText = "Hide";
    }
    else{
        input.type = "password";
        eye.innerText = "Show";
    }
}
