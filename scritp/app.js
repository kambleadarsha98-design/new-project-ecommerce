let  heartBtn =   document.querySelector("#heart"); 


heartBtn.addEventListener("click",   function(){
    if(heartBtn.src . includes ("heart.png")){
        heartBtn.src =  "assest/heart (3).png"; 
    } else{
        heartBtn.src =  "assest/heart.png"; 
    } 

    heartBtn.style.width =  "20px";
});