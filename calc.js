let string="";
// const box=document.querySelector(".box .container");
   const btn=document.querySelectorAll('.box');
   Array.from(btn).forEach((box) => {
    box.addEventListener('click',(e)=>{
        console.log("clicked");
        let op=['+','-','*','/','+/-','%','.'];
        if(e.target.innerHTML=="=" ) { 
            if(op.includes(string[string.length-1])) { return; }
            // op.disabled=false;
            string=eval(string); 
          document.querySelector('input').value=string;
        }
        else if(e.target.innerHTML=="AC") { 
            string="";
            document.querySelector('input').value=string;
        }
        else if(e.target.innerHTML=="clr"){
            string=string.substring(0,string.length-1);
             document.querySelector('input').value=string;
        } 
      
        else{    
        
            if(op.includes(e.target.innerHTML) && op.includes(string[string.length-1])){
                return;
            }   string+=e.target.innerHTML;
         document.querySelector('input').value=string;
        }
     
 })
})
