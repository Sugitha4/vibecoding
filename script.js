function login(){

let user=document.getElementById("username").value;

let pass=document.getElementById("password").value;

if(user=="24CSR161" && pass=="1/1/2006"){

document.getElementById("loginPage").style.display="none";

document.getElementById("main").style.display="block";

}

else{

document.getElementById("error").innerHTML="Invalid Register Number or DOB";

}

}



function togglePassword(){

let pass=document.getElementById("password");

if(pass.type==="password"){

pass.type="text";

}

else{

pass.type="password";

}

}



function show(id){

let sections=document.querySelectorAll(".content");

sections.forEach(s=>s.style.display="none");

document.getElementById(id).style.display="block";

}



function calculate(){

let ca=[40,42,39];

let exam=[45,44,46];

let attendance=90;

let avgCA=(ca[0]+ca[1]+ca[2])/3;

let avgExam=(exam[0]+exam[1]+exam[2])/3;

let internal=(avgCA*0.4)+(avgExam*0.5)+(attendance*0.1);

document.getElementById("internal").innerHTML=

"Calculated Internal Marks : "+internal.toFixed(2);

}