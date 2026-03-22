const input = document.getElementById("numInput");
const calculateBtn = document.getElementById("btnCalculate").addEventListener("click", calculatingB)
const  clearBtn = document.getElementById("btnClear").addEventListener("click", clearB)
const screenResult = document.getElementById("result")


input.addEventListener("keydown", (e)=>{
    if(e.key==="Enter"){
        calculatingB()
    }
    if(e.key==="Escape"){
        clearB()
    }
})

//funtions 
function getMax(arr){
    return arr.reduce((acc,num)=>num>acc?num:acc);
}
function getMim(arr){
    return arr.reduce((acc,num)=>num<acc?num:acc);
}

function addingArray (arr){
   return arr.reduce((acc,num)=>acc+num,0);
}
function multiplyArray(arr){
    return arr.reduce((acc,num)=>acc*num,1);
}

function calculatingB (){
   const valor= input.value;
   if(valor===""){
    screenResult.innerText="❌ Enter numbers!"
    return;
   }

   const stringArray = valor.split(",").map(s => s.trim());
   const numberArray = stringArray.map(Number);
   if(numberArray.some(n=>isNaN(n))){
    screenResult.innerText="❌ Enter only numbers!"
    return;
   }

   const sum = addingArray(numberArray);
   const average = (sum/numberArray.length).toFixed(1);
   const amount = numberArray.length;
   const product = multiplyArray(numberArray);
   const max = getMax(numberArray);
   const min = getMim(numberArray);
 
   screenResult.innerHTML = `Sum: ${sum} <br> Average: ${average} <br> Amount: ${amount} <br> Product: ${product} <br> Largest number:${max} <br> Smallest number:${min}`

}

function clearB (){
    screenResult.innerText = "";
    input.value = "";
    input.focus();
}
input.focus();