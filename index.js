let field=document.getElementById("field");
let box1=document.getElementsByClassName("box1");
 let Str="";
for( let i of box1){
    i.onclick=function(){
         if(i.textContent=="AC"){
             Str = "";                
            field.textContent = ""; 
         }
         else if(i.textContent=="X"){
           Str= Str.slice(0,Str.length-1)
            field.textContent=Str;
         }
         else if(i.textContent=="="){
               Str=eval(Str);
               field.textContent=Str;
         }
         else{
             Str+=i.textContent;
             field.textContent=Str;
         }

}

}
