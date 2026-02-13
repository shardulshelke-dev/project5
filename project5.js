 function time(){
    
let hour = document.getElementById("hr");
let minute = document.getElementById("minute");
let second = document.getElementById("second");

let now = new Date();
let hours = now.getHours();
let min = now.getMinutes();
let sec = now.getSeconds();
hours =hours % 12 || 12;
min = min < 10 ? "0"+min:min;
hours = hours < 10 ? "0"+hours:hours;
sec = sec < 10 ? "0"+sec:sec; 
hour.innerText = hours;
console.log(hours)
minute.innerText = min;
second.innerText = sec;   
}


setInterval(() => {
   time() 
}, 1000);