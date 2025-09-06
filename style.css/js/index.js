//<- - - Example 1- - - >

/* var num = window.prompt("enter yuor numper")
console.log(num) */

//<- - - Example 2- - - >

/* var num = window.prompt("enter yuor numper")
if (num % 3 ===0 && num % 4 ===0 ) {
    console.log("yes")
}else{
    console.log("no")
} */

//<- - - Example 3- - - >

/* var num1 = window.prompt("enter yuor numper")
var num2 = window.prompt("enter yuor numper")

if (num1 > num2) {
    console.log(num1)
}else{
    console.log(num2)
} */

//<- - - Example 4- - - >

/* var num = window.prompt("enter yuor numper");
if (num > 0) {
  console.log("positive");
} else if (num < 0) {
  console.log("negative");
} else if (num == 0) {
  console.log("0");
} else {
  console.log(" No numper");
} */

//<- - - Example 5- - - >

/* var num1 = window.prompt("enter yuor numper 1")
var num2 = window.prompt("enter yuor numper 2") 
var num3 = window.prompt("enter yuor numper 3") 

if (num1 > num2 || num1 > num3 , num1 > num2 || num1 > num3  ) {
    console.log( "Max element = " ,num1 )

} */

//<- - - Example 6- - - >

/*   var num = window.prompt("enter yuor numper")
     if (num % 2 === 0) {
        console.log("even")
     } else{
        console.log("odd")
     } */

//<- - - Example 7- - - >

/*  var char = window.prompt("enter yuor character")
   if (char == "a"  , char == "e" ,char == "i" ,char == "o" ,char == "u"  ) {
   console.log("vowel")
   }else{
   console.log("Consonant")
   } */

//<- - - Example 8- - - >

/*  var num = window.prompt("enter yuor numper")
for(i = 1 ; i<=num ; i++){
    console.log(i)
} */

//<- - - Example 9- - - >

/* var num = window.prompt("enter yuor numper")
for(i = 1 ; i<=12 ; i++){
     console.log(i*num)     
} */

//<- - - Example 10- - - >

/*   var num = window.prompt("enter yuor numper")
     for(i = 2 ; i<=num ; i+=2){
          console.log(i)     
     }  */

//<- - - Example 11- - - >
/* 
      var num1 = window.prompt("enter yuor numper")   
      var num2 = window.prompt("enter yuor numper")   
      if (true) {
        console.log(num1**num2)
      }
 */

//<- - - Example 12- - - >

/*     var num1 = +window.prompt("enter yuor numper1")   
      var num2 = +window.prompt("enter yuor numper2")   
      var num3 = +window.prompt("enter yuor numper3")   
      var num4 = +window.prompt("enter yuor numper4")   
      var num5 = +window.prompt("enter yuor numper5")   
      if (true) {
        console.log("Total marks = ", num1+num2+num3+num4+num5)
        console.log("Average Marks =", (num1+num2+num3+num4+num5)/5 )
        console.log("Percentage =", (num1+num2+num3+num4+num5)/5,'%')
      }   */

//<- - - Example 13- - - >

/*     var num = +window.prompt("enter yuor numper")
     switch (num) {
        case 1:
        case 3:
        case 5:
        case 7:
        case 8:
        case 10:
        case 12:
            console.log("Days in Month: 31")
            break;
        case 2:
             console.log("Days in Month: 29")
            break;
        case 4:
        case 6:
        case 9:
        case 11:
             console.log("Days in Month: 30")
            break;
        default:
            console.log("No numper")
            break;
     }  */

//<- - - Example 14- - - >

/* var mark1 = +window.prompt("write marks of Physics");
var mark2 = +window.prompt("write marks of Chemistry");
var mark3 = +window.prompt("write marks of Biology");
var mark4 = +window.prompt("write marks of Mathematics");
var mark5 = +window.prompt("write marks of Computer");

var percentage = ((mark1 + mark2 + mark3 + mark4 + mark5) / 500) * 100;

if (percentage >= 90) {
  console.log("Your Percentage is: ",percentage,"%");
    console.log("Grad = A");
} else if (percentage >= 80) {
  console.log("Your Percentage is: ",percentage,"%");
    console.log("Grad = B");
} else if (percentage >= 70) {
  console.log("Your Percentage is: ",percentage,"%");
    console.log("Grad = C");
} else if (percentage >= 60) {
  console.log("Your Percentage is: ",percentage,"%");
    console.log("Grad = D");
} else if (percentage >= 50) {
  console.log("Your Percentage is: ",percentage,"%");
    console.log("Grad = E");
} else {
  console.log("Your Percentage is: ",percentage,"%");
    console.log("Grad = F");
} */

//<- - - Example 15- - - >

/* 
    var num = +window.prompt("enter yuor numper")
    switch (num) {
       case 1:
       case 3:
       case 5:
       case 7:
       case 8:
       case 10:
       case 12:
           console.log("Days in Month: 31")
           break;
       case 2:
            console.log("Days in Month: 29")
           break;
       case 4:
       case 6:
       case 9:
       case 11:
            console.log("Days in Month: 30")
           break;
       default:
           console.log("No numper")
           break;
    }  */

//<- - - Example 16- - - >

/* var char = window.prompt("enter character ");
switch (char) {
  case "a":
  case "e":
  case "o":
  case "u":
  case "i":
    console.log("character is vowel");
    break;

  default:
    console.log("character is consonant");

    break;
}
 */

//<- - - Example 17- - - >

/* var num1 = +window.prompt("Enter first number:");
var num2 = +window.prompt("Enter second number:");

switch (true) {
    case (num1 > num2):
        console.log("Maximum: " , num1);
        break;
    case (num2 > num1):
        console.log("Maximum: " , num2);
        break;
    default:
        console.log("Both numbers are equal");
} */

//<- - - Example 18- - - >

/*  var num = +window.prompt("Enter number:");
switch ( num % 2 ) {
  case  0:
    console.log("even")
    break;

  default:
    console.log("odd")
    break;
} */

//<- - - Example 19- - - >

/* var num = +window.prompt("Enter number:");

switch (true) {
  case num > 0:
    console.log("positive");
    break;
  case num < 0:
    console.log("negative");
    break;
  case num == 0:
    console.log("0");
    break;

  default:
    console.log("Not a numper");
    break;
} */



    //<- - - Example 20- - - >

    
    //  var num1 = +window.prompt("Enter first number:");
    // var operator = window.prompt("Enter operator (+, -, *, /):");
    // var num2 = +window.prompt("Enter second number:");
    
    // switch (operator) {

    //     case '+':
    //         console.log("Result: "  (num1 + num2));
    //         break;


    //     case '-':
    //         console.log("Result: "  (num1 - num2));
    //         break;


    //     case '*':
    //         console.log("Result: "  (num1 * num2));
    //         break;


    //     case '/':
    //         if (num2 !== 0) {
    //             console.log("Result: "  (num1 / num2));
    //         } else {
    //             console.log("Cannot divide by zero!");
    //         }
    //         break;

    //     default:
    //         console.log("Invalid operator!");
    // } 
    