function CheckYearLeap(){
    let text;
    let year=prompt("Please enter your year:");
        if (year %4 == 0 && year % 100 !==0){
            text="This is leap year";
        }if(year % 400==0){
            text="This is leap year";
        }else{text="this is not year leap";}
document.getElementById("text").innerHTML=text;
}

function ShowJoin(){
    let result="";
    let mycolor=["Red","Green","White","Black"];
    for(i=0; i<mycolor.length ;i ++){
        result += mycolor[i];
        if(i <mycolor.length-1){
            result +=",";
        }
    }
 document.getElementById("result").innerHTML=result;
}

function ShowDate(){
    const now=new Date();
    const timeString=now.toLocaleTimeString();
    document.getElementById("time").innerHTML=`Current time: ${timeString}`;
    let hour=now.getHours();
    let message;
    if (hour < 12){
        message="Good Morming";
    }else if(hour <18){
        message="Good Afternoon";
    }else
        message="Good Evenning";
document.getElementById("message").innerHTML=message;
}
const myInterval= setInterval(ShowDate, 1000)

function Encrypt() {
    let text = prompt("Enter your message:");
    let shift = prompt("Enter shift number:");
    shift = parseInt(shift);
    let result = "";
    for (let i = 0; i < text.length; i++) {
        let ch = text[i];
        if (ch >= 'A' && ch <= 'Z') {
            let code = ch.charCodeAt(0);
            let newCode = ((code - 65 + shift) % 26) + 65;
            result += String.fromCharCode(newCode);
        }else if (ch >= 'a' && ch <= 'z') {
            let code = ch.charCodeAt(0);
            let newCode = ((code - 97 + shift) % 26) + 97;
            result += String.fromCharCode(newCode);
        }else {
            result += ch;
        }
    }

    document.getElementById("cipherResult").textContent = "Encrypted Message: " + result;
}

function Decrypt() {
    let text = prompt("Enter cipher text:");
    let shift = prompt("Enter shift number:");
    shift = parseInt(shift);
    let result = "";
    for (let i = 0; i < text.length; i++) {
        let ch = text[i];
        if (ch >= 'A' && ch <= 'Z') {
            let code = ch.charCodeAt(0);
            let newCode = ((code - 65 - shift + 26) % 26) + 65;
            result += String.fromCharCode(newCode);
        }else if (ch >= 'a' && ch <= 'z') {
            let code = ch.charCodeAt(0);
            let newCode = ((code - 97 - shift + 26) % 26) + 97;
            result += String.fromCharCode(newCode);
        }else {
            result += ch;
        }
    }

    document.getElementById("cipherResult").textContent = "Decrypted Message: " + result;
}

