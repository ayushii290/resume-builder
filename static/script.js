document.addEventListener("DOMContentLoaded", () => {


const fields = [
    "name",
    "email",
    "phone",
    "linkedin",
    "github",
    "summary",
    "education",
    "experience",
    "projects",
    "skills",
    "certifications"
];



const previewMap = {

    name:"previewName",
    email:"previewContact",
    phone:"previewContact",
    linkedin:"previewContact",
    github:"previewContact",

    summary:"previewSummary",
    education:"previewEducation",
    experience:"previewExperience",
    projects:"previewProjects",
    skills:"previewSkills",
    certifications:"previewCertifications"

};





// Load saved data

fields.forEach(field => {

    const input = document.getElementById(field);

    const saved = localStorage.getItem(field);


    if(saved && input){

        input.value = saved;

    }


});






function updatePreview(){


    const name =
    document.getElementById("name").value || "Your Name";


    document.getElementById("previewName").innerText = name;



    const email =
    document.getElementById("email").value;


    const phone =
    document.getElementById("phone").value;


    const linkedin =
    document.getElementById("linkedin").value;


    const github =
    document.getElementById("github").value;



    let contact=[];


    if(email) contact.push(email);

    if(phone) contact.push(phone);

    if(linkedin) contact.push(linkedin);

    if(github) contact.push(github);



    document.getElementById("previewContact").innerText =
    contact.length ? contact.join(" | ") : "Email | Phone";




    fields.forEach(field=>{


        if(
            field !== "name" &&
            field !== "email" &&
            field !== "phone" &&
            field !== "linkedin" &&
            field !== "github"
        ){


            const value =
            document.getElementById(field).value;


            document.getElementById(
                previewMap[field]
            ).innerText =
            value || "";

        }


    });



}







// Live update + save


fields.forEach(field=>{


    const input =
    document.getElementById(field);



    input.addEventListener("input",()=>{


        localStorage.setItem(
            field,
            input.value
        );


        updatePreview();


    });


});







// Reset


document
.getElementById("resetBtn")
.addEventListener("click",()=>{


    fields.forEach(field=>{


        document.getElementById(field).value="";


        localStorage.removeItem(field);


    });



    updatePreview();



});







// PDF Download


document
.getElementById("downloadBtn")
.addEventListener("click",async()=>{


const data={};


fields.forEach(field=>{


    data[field]=
    document.getElementById(field).value;


});



try{


const response =
await fetch("/generate-pdf",{


method:"POST",


headers:{

"Content-Type":"application/json"

},


body:JSON.stringify(data)



});



const blob =
await response.blob();



const url =
window.URL.createObjectURL(blob);



const a=document.createElement("a");


a.href=url;


a.download="resume.pdf";


document.body.appendChild(a);


a.click();


a.remove();



window.URL.revokeObjectURL(url);



}

catch(error){


alert("PDF generation failed");


console.log(error);



}



});





updatePreview();



});