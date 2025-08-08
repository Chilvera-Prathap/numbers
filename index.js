let count=0
const increment=document.querySelector('.incr');
const decrement=document.querySelector('.decr');
const reset=document.querySelector('.reset');
const count1=document.querySelector('.count');

count1.textContent = count;

increment.addEventListener("click",()=>{   
    count++;
    count1.textContent = count;
    

})
decrement.addEventListener("click",()=>{
    count--;
    count1.textContent = count;
    

})
reset.addEventListener("click",()=>{
    count=0;
    count1.textContent = count;
    

})



