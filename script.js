const PI = 3.1415;
const G = 6.6743e-11;

function calculateOrbit(){
      let r = parseFloat(document.getElementById("radius").value);
      let M= parseFloat(document.getElementById("mass").value);
     

      let T = Math.sqrt((4*PI*PI * Math.pow(r,3)) / (G*M));
        
    

      let output = `The time is ${T}`; 
      document.getElementById("result").innerText = output;
      

}
