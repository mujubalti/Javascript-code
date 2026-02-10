let math = 23;
let english = 23;
let urdu = 23;
let bio = 23;
let phy = 23;
total = 300;

obtainmarks = math+english+urdu+bio+phy;
percentage = (obtainmarks/total)*100;
console.log("Percentage "+percentage);

if (percentage>=90 && percentage<=100)
    console.log("Grade A+");
else if(percentage>=80 && percentage<=90)
    console.log("Grade A");
else if(percentage>=70 && percentage<=80)
    console.log("Grade B");
else if(percentage>=60 && percentage<=70)
    console.log("Grade C");
else if(percentage>=50 && percentage<=60)
    console.log("Grade D");
else if(percentage>=40 && percentage<=50)
    console.log("Grade E");
else if(percentage>=1 && percentage<=39)
    console.log("Grade Fail");
else if(percentage>=1 && percentage<=39)
    console.log("Grade Fail");
else if(percentage>=90 && percentage<=95)
    console.log("Grade a++");
else if(percentage>=90 && percentage<=95)
    console.log("Grade a++");
else console.log("technical error")

require("./else-if")