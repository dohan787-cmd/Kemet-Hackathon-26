

const questions =[
    {
        title:"what is your full name ?",
        type:"text",
        placeholder:"Enter your full name",
        key:"fullname"
    },
    {
       title:"what is your email ?",
        type:"email",
        placeholder:"example@email.com",
        key:"email" 
    },
    {
        title:"what is your date of birth ?",
        type:"date",
        placeholder:"1/2/2009",
        key:"birthDate"
    },
    {
        title:"which country do you live in?",
        type:"text",
        placeholder:"Egypt",
        key:"country"
    },
    {
        title:"what is your education level ?",
        type:"select",
         key:"education",
        Options:[
            "Middle school",
            "High school",
            "University",
            "Graduate",
        ]
       
    },
    {
        title:"what is your current status ?",
        type:"select",
        key:"status",
        Options:[
            "Student",
            "University Student",
            "Employee",
            "freelancer",
        ]
    }
];


let current =0;
let profile ={};


function showQuestion(){
    const q =questions[current];
    document.getElementById("step").innerText=
    `Step ${current+1} of ${questions.length}`;
    document.getElementById("question").innerText = q.title;
    const answerBox = document.getElementById("answerBox");
    answerBox.innerHTML ="";
    if(q.type =="select"){
        let select = document.createElement("select");
        
        select.id ="answer";
         q.Options.forEach(Option => {
            
         let op = document.createElement("option");
         
         op.value=Option;

         op.innerText =Option;

         select.appendChild(op);

         }
         ) ;
         if(profile[q.key]){
            select.value =profile[q.key]; 
         }    
         answerBox.appendChild(select);
        }else{
            let input =document.createElement("input");
            input.type =q.type;
            input.placeholder =q.placeholder || "";
            input.id ="answer";
            
            input.value =profile[q.key] || "";
            
            if (profile[q.key]){
                input.value =profile[q.key];

            }
            answerBox.appendChild(input);
    
      }
      const backBtn =document.getElementById("backBtn");
      if(current === 0){
        backBtn.style.display ="none";
      }else{
        backBtn.style.display ="inline-block";
      }

}

       

    
function nextQuestion()
{
   const value =document.getElementById("answer").value.trim();
   if(value ==""){
    alert("please answer this question befor continuing");
    return;
   }
   profile[questions[current].key]=value;
   current++;
   if (current < questions.length){

 
   showQuestion();

}else{
    console.log(profile);
    localStorage.setItem("profile",JSON.stringify(profile));

}
  }
   

function previousQuestion(){
    if( current>0){
        current--;
        showQuestion();
    }
}

const backBtn = document.getElementById("backBtn");
if (current ===0){
    backBtn.style.display ="none";
}else{
    backBtn.style.display ="inline-block";

}

document.addEventListener("keydown", function(event){
    if(event.key === "Enter"){
        event.preventDefault();
        nextQuestion();
    }

});


}else{
    console.log(profile);
    localStorage.setItem("profile" , JSON.stringify(profile));
window.location.href ="welcome2.html";
}
















showQuestion();
document.getElementById("nextBtn").addEventListener("click",nextQuestion);

document.getElementById("backBtn").addEventListener("click",previousQuestion);



