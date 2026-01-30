const dob=document.getElementById('dob');
const button=document.getElementById('calculate-age');
const result=document.getElementById('result');

function getAge(){
    if(!dob.value){return result.textContent= "Please enter a date"}
    const dobObj = new Date(dob.value);
    const now = new Date()
    let age = now.getFullYear() - dobObj.getFullYear();
    if(now.getMonth() < dobObj.getMonth() || (now.getMonth() - dobObj.getMonth()===0 && now.getDate() - dobObj.getDate()<0)){age--}
    const birthday = dobObj.getUTCDay()
    const weekdays = ["Sunday", 'Monday','Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    result.textContent = `Age is ${age} and day is ${weekdays[birthday]}`;
    console.log(age)
}
button.addEventListener('click', getAge);


