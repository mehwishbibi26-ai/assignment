// chp 1

// Q1
// alert("Welcome to my web!")

// Q: 2
// document.write("Please enter a  password.")

// Q: 3
// document.write("Welcome to JS coding...<br>Happy Codes")

// Q: 4

// alert("Welcome to JS coding...")
// alert("Happy Codes!")

// Q: 5
// alert("Hello... I can run JS codes through my web browser's console")

// Q 6

// <!DOCTYPE html>
// <html lang="en">
// <head>
//     <title>Dev - jawad </title>
// </head>
// <body>
// <h1>jawad</h1>
// <script>
// alert("I'm currently learning java script from sylani.");
// </script>
// </body>
// </html>

// Q: 7
// b. Body (before your page's HTML)

// c. Body (inside your page's HTML)
// d. Body (after your page's HTML)
// Q7 Head (a)
// <!DOCTYPE html>
// <html lang="en">
// <head>
//     <title>jawads</title>
// <script>
// alert("Testing alert");
// </script>
// </head>
// <body>
// <h1>Domslair</h1>
// </body>
// </html>

// b) script in body before the html content
// <!DOCTYPE html>
// <html lang="en">
// <head>
//     <title>jawads</title>
// </head>
// <body>
// <script>
// alert("Testing alert");
// </script>
// <h1>jawads</h1>
// </body>
// </html>

// c) script inside the html

// <!DOCTYPE html>
// <html lang="en">
// <head>
//     <title>jawads</title>
// </head>
// <body>
// <div>
// <h1>Hey, I'm jawad (inside Html Pages)</h1>
//     <button>Click Me</button>
// <script>
// alert("working");
// </script>
// </div>
// </body>
// </html>

// d) script after everything else in body

// <!DOCTYPE html>
// <html lang="en">
// <head>
//     <title>Dev jawad </title>
// </head>
// <body>
// <div>
// <h1>Question no. 7 d (inside Html Pages)</h1>
//     <button>Click Me</button>
// </div>
// <script>
// alert("Working After Html Pages");
// </script>
// </body>
// </html>
// chp 2
// Q 1
// var username

// Q: 2

// var myName = "jawad";

// Q: 3
// a) Declare a JS variable, titled message.
// b) Assign "Hello World" to variable message.
// c) Display the message in alert box.
// var message
// message = "Hello World"
// alert(message);

// Q: 4
// var studentName = "jawad";
// var studentAge = 23;
// var studentCertification = "ai app develpor";
// alert(studentName)
// alert(studentAge+" year old")
// alert(studentCertification);

// Q 5
// var order = "zinger \n zing \n zin \n zi \n z"
// alert(order);

// Q: 6
// var email = "nasreenbibi68@gmail.com"
// alert("My email address is "+email);

// Q7
// Ans: 
// var book = "learning Javascript";
// alert("I am trying to learn from the Book "+book);

// Q: 8
// document.write("<h2>Yeh! I write HTML content through Javascript</h2>")

// Q: 9
// var coolText = "▬▬▬▬.....▬▬▬"
// alert(coolText)


// chp 3

// Q: 1
// var age = 23
//  alert("i am "+age+" year old")

// Q: 2
// var numberOfVisits = 11
// alert("You have visited this site " + numberOfVisits + " times")

// Q: 3
// birthYear = 2001;
// document.write("<h1>My birth year "+birthYear+"</h1>)
// document.write("<h1>Data type of my decleared variable is "+typeof(birthYear)</h1>")

// Q: 4
// var visitor_name = "jawad ";
// var product_title = "T-shirt";
// var product_qty = 3
// document.write(visitor_name+" ordered "+product_qty+" "+product_title+"(s) on XYZ Clothing store")


// chp 4

// Q: 1
// var name="jawad",age=23,city="karachi"

// Q: 2

// legal:
// var myName

// var firstName
// var $price
// var _score
// var totalMarks234

// illegal:
// var 1stName     
// var first-name    
// var var         
// var my@email    

// Q: 3
// document.write("<h1>Rules for naming JS variables</h1>")
// document.write("<p>Variable names can only contains,letter, numbers, $ and _ . For example: $my_1stVariable<br></p>")
// document.write("<p>Variable names begin with a letter, $ or _ . For example: $name, _name or name<br></p>")
// document.write("<p>Variable names are case Sensitive</p>")
// document.write("<p>Variable names should not be JS keywords</p>")


// chp 5

// Q: 1
// var num1 = 3
// var num2 = 5
// var sum = num1 + num2
// document.write("Sum of " + num1 + " and " + num2 + " is " + sum)

// Q: 2

// subtraction
// var num1 = 3
// var num2 = 5
// var subtract = num1 - num2
// document.write("Subtraction of " + num1 + " and " + num2 + " is " + subtract + "<br>")

// multiplication
// var num1 = 3

// var num2 = 5
// var multiply = num1 * num2
// document.write("Multiplication of " + num1 + " and " + num2 + " is " + multiply + "<br>")

// division

// var num1 = 3
// var num2 = 5
// var divide = num1 / num2
// document.write("Division of " + num1 + " and " + num2 + " is " + divide + "<br>")

// modulus
// var num1 = 3
// var num2 = 5
// var modulus = num1 % num2
// document.write("Modulus of " + num1 + " and " + num2 + " is " + modulus)

// Q: 3
// var myNum
// document.write("Value after variable declaration is " + myNum + "<br>")
// myNum = 5
// document.write("Initial value : " + myNum + "<br>")
// ++myNum
// document.write("Value after increment is : " + myNum + "<br>")
// myNum += 7
// document.write("Value after addition is : " + myNum + "<br>")
// myNum--
// document.write("Value after decrement is : " + myNum + "<br>")
// var remainder = myNum % 3
// document.write("The remainder is : " + remainder + "<br>")

// Q: 4
// var ticketPrice = 500
// var ticketQty = 3
// var ticketBill = ticketPrice * ticketQty
// document.write("Total cost to buy " + ticketQty + " tickets to a movie is " + ticketBill + " PKR.")

// Q: 5
// var table = 1
// document.write("Table of " + table + "<br>")
// for (let i = 0; i <= 10; i++) {
//     var answer = table * i
//     document.write(table + " x " + i + " = " + answer + "<br>")
// }

// Q: 6
// F = (C x 9/5) + 32, C = (F - 32) x 5/9
// var celsiusTemperature = 25
// var convertFerhenheit = (celsiusTemperature * 9 / 5) + 32
// document.write(celsiusTemperature + "<sup>o</sup>C is " + convertFerhenheit + "<sup>o</sup>F<br>")
// var fahrenheitTemperature = 70
// var convertCelcius = (fahrenheitTemperature - 32) * 5 / 9
// document.write(fahrenheitTemperature + "<sup>o</sup>F is " + convertCelcius + "<sup>o</sup>C")

// Q: 7
// var itemPrice1 = 350
// var itemPrice2 = 100
// var qtyItem1 = 3
// var qtyItem2 = 7
// var shippingCharges = 100
// var totalCost = (itemPrice1 * qtyItem1) + (itemPrice2 * qtyItem2) + shippingCharges
// document.write("Price of item 1 is " + itemPrice1 + "<br>")
// document.write("Quantity of item 1 is " + qtyItem1 + "<br>")
// document.write("Price of item 2 is " + itemPrice2 + "<br>")
// document.write("Quantity of item 2 is " + qtyItem2 + "<br>")
// document.write("Shipping Charges is " + shippingCharges + "<br><br>")
// document.write("Total Cost of your order is " + totalCost)

// Q: 8

// var totalMark = 980
// var obtainedMark = 808
// var percentage = (obtainedMark / totalMark) * 100
// document.write("<h1>Marks Sheet</h1>")
// document.write("Total marks: " + totalMark + "<br>")
// document.write("Marks obtained: " + obtainedMark + "<br>")
// document.write("Percentage: " + percentage + "<br>")

// Q: 9
// (1 USD = 104.80 PKR, 1 SAR = 28 PKR)
// var totalCurrency = (10 * 104.80) + (25 * 28)
// document.write("<h1>Currency in PKR</h1><br>")
// document.write("Total Currency in PKR is: " + totalCurrency)

// Q: 10
// var myNum = ((10 + 5) * 10) / 2
// document.write("Result: " + myNum)

// Q: 11
// var currentYear = new Date().getFullYear()
// var userBirthYear = 1992
// var age1 = currentYear - userBirthYear
// var age2 = age1 - 1
// document.write("<h1>Age Calculator</h1>")
// document.write("Current Year : " + currentYear + "<br>")
// document.write("Birth Year : " + userBirthYear + "<br>")
// document.write("They are either " + age1 + " or " + age2 + " years old")

// Q: 12
// circumference = 2 x pi x r, area = pi x r^2, pi = 3.142
// var circleRadius = 20
// var pie = 3.142
// var radiusSquare = Math.pow(circleRadius, 2)
// var circumference = 2 * (pie * circleRadius)
// var area = pie * radiusSquare
// document.write("<h1>The Geometrizer</h1>")
// document.write("Radius of a circle is: " + circleRadius + "<br>")
// document.write("The circumference is " + circumference + "<br>")
// document.write("The area is " + area)

// Q: 13

// var snackName = "Yums"
// var currentAge = 18
// var maxAge = 70
// var snackPerDay = 3
// var reqSnack = (maxAge - currentAge) * 365 * snackPerDay
// document.write("<h1>The Lifetime Supply Calculator</h1>")
// document.write("Favourite Snack: " + snackName + "<br>")
// document.write("Current Age: " + currentAge + "<br>")
// document.write("Estimated Maximum Age: " + maxAge + "<br>")
// document.write("Amount of snack per day: " + snackPerDay + "<br>")
// document.write("You will need " + reqSnack + " " + snackName + " to last you until the ripe old age of " + maxAge)

// chp 6-9

// Q: 1
// var a = 10
// document.write("The value of a is " + a + "<br>")
// document.write("The value of ++a is " + (++a) + "<br>")
// document.write("The value of a now is " + a + "<br>")
// document.write("The value of a++ is " + (a++) + "<br>")
// document.write("The value of a now is " + a + "<br>")
// document.write("The value of --a is " + (--a) + "<br>")
// document.write("The value of a now is " + a + "<br>")
// document.write("The value of a-- is " + (a--) + "<br>")
// document.write("The value of a now is " + a + "<br>")

// Q: 2

// var a = 2, b = 1
// var result = --a - --b + ++b + b--
// document.write("a = " + a + "<br>")
// document.write("b = " + b + "<br>")
// document.write("result = " + result + "<br>")

// Q: 3
// var userName = prompt("Please enter your name")
// document.write("Welcome to  website Mr. " + userName)

// Q: 4

// Q: 5
// var tableNum = prompt("Enter the table number") || 3
// document.write("The table of " + tableNum + " is: <br>")
// for (let i = 1; i <= 10; i++) {
//     var answer = tableNum * i
//     document.write(tableNum + " x " + i + " = " + answer + "<br>")
// }

// Q: 6
// var subject1 = prompt("Enter thr subject 1 Name")
// var subject2 = prompt("Enter the subject 2 Name")
// var subject3 = prompt("Enter the subject 3 Name")
// var totalMarks = 200
// var grandTotalMarks = 400
// var subMark1 = prompt("Enter the " + subject1 + " Marks")
// var subMark2 = prompt("Enter the " + subject2 + " Marks")
// var subMark3 = prompt("Enter the " + subject3 + " Marks")
// var totalObtMarks = Number(subMark1) + Number(subMark2) + Number(subMark3)
// var percentSub1 = Number(subMark1) / Number(totalMarks) * 200 + "%"
// var percentSub2 = Number(subMark2) / Number(totalMarks) * 200 + "%"
// var percentSub3 = Number(subMark3) / Number(totalMarks) * 200 + "%"
// var totalObtPercent = totalObtMarks / grandTotalMarks * 200 + "%"
// document.write("<h1>Subject Total Marks Obtained MArks Percentage</h1>")
// document.write(`
//     <table>
//     <tbody>
//     <tr>
//     <th>Subject</th>
//     <th>Total Marks</th>
//     <th>Obtained Marks</th>
//     <th>Percentage</th>
//     </tr>
//     <tr>
//     <td>${subject1}</td>
//     <td>${totalMarks}</td>
//     <td>${subMark1}</td>
//     <td>${percentSub1}</td>
//     </tr>
//     <tr>
//     <td>${subject2}</td>
//     <td>${totalMarks}</td>
//     <td>${subMark2}</td>
//     <td>${percentSub2}</td>
//     </tr>
//     <tr>
//     <td>${subject3}</td>
//     <td>${totalMarks}</td>
//     <td>${subMark3}</td>
//     <td>${percentSub3}</td>
//     </tr>
//     <tr>
//     <th>Total</th>
//     <th>${grandTotalMarks}</th>
//     <th>${totalObtMarks}</th>
//     <th>${totalObtPercent}</th>
//     </tr>
//     </tbody>
//     </table>
// `)



// chp 9 to 11




// Q: 1
// var City = prompt("Please enter your city name")
// if (userCity === "Karachi") {
//     alert("Welcome to city of lights")
// }

// Q: 2
// var userGender = prompt("Please enter your gender")
// if (userGender === "male") {
//     alert("Good Morning Sir")
// } else if (userGender === "female") {
//     alert("Good Morning Ma'am")
// }

// Q: 3
// var trafficSignal = prompt("Please enter the color of the traffic signal")
// if (trafficSignal === "Red") {
//     alert("Must Stop")
// } else if (trafficSignal === "Yellow") {
//     alert("Ready to move")
// } else if (trafficSignal === "Green") {
//     alert("Move now")
// }

// Q: 4
// var remainingFuel = parseFloat(prompt("What is the remaining fuel in the car?"))
// if (remainingFuel < 0.25) {
//     alert("Please refill the fuel in your car")
// }

// Q: 5

// a) var a = 4, check if (++a === 5)

// b) var b = 82, check if (b++ === 83)

// c) var c = 12
// if (c++ === 13) -> doesn't show, checks 12 first, c becomes 13 after
// if (c === 13) -> shows, c is 13 now
// if (++c < 14) -> doesn't show, c becomes 14 first, 14 < 14 is false
// if (c === 14) -> shows, c is 14

// d) materialCost = 2000, laborCost = 2000, totalCost = 2200
// check totalCost === laborCost + materialCost -> shows, 2200 === 22000 is true

// e) if(true) always shows, if(false) never shows

// Q: 6
// var englishMarks = prompt("Please enter the English marks:")
// var biohMarks = prompt("Please enter the Bio marks:")
// var mathMarks = prompt("Please enter the Math marks:")
// var totalMarks = Number(prompt("Please enter the total marks:"))
// var obtainedMark = Number(englishMarks) + Number(biohMarks) + Number(mathMarks)
// var obtainedPercent = parseInt((obtainedMark / totalMarks) * 100)
// var Grade, Remarks
// if (obtainedPercent >= 90) {
//     Grade = "A+"
//     Remarks = "Excellent"
// } else if (obtainedPercent >= 80) {
//     Grade = "A"
//     Remarks = "Very Good"
// } else if (obtainedPercent >= 70) {
//     Grade = "B"
//     Remarks = "Good"
// } else if (obtainedPercent >= 60) {
//     Grade = "C"
//     Remarks = "Satisfactory"
// } else if (obtainedPercent >= 50) {
//     Grade = "D"
//     Remarks = "Pass"
// } else {
//     Grade = "F"
//     Remarks = "Fail"
// }
// document.write(`<h1>Mark Sheet</h1>
//     Total marks: ${totalMarks}<br>
//     Marks obtained: ${obtainedMark}<br>
//     Percentage obtained: ${obtainedPercent}%<br>
//     Grade: ${Grade}<br>
//     Remarks: ${Remarks}<br>
// `)

// Q: 7
// var secretNum = Math.floor(Math.random() * 10) + 1
// var guessNum = parseInt(prompt("Guess the secret number between 1 to 10"))
// if (guessNum === secretNum) {
//     alert("Bingo! Correct answer")
// } else if (guessNum + 1 === secretNum) {
//     alert("Close enough to the correct answer")
// } else {
//     alert("Wrong guess! The correct answer was " + secretNum)
// }

// Q: 8
// var userNum = prompt("Enter a number to check if it's divisible by 3")
// var remain = parseInt(userNum) % 3
// if (remain === 0) {
//     alert(userNum + " is divisible by 3")
// } else {
//     alert(userNum + " is not divisible by 3")
// }

// Q: 9
// var userNum = prompt("Enter a number to check if it's even or odd")
// if (parseInt(userNum) % 2 === 0) {
//     alert(userNum + " is an even number")
// } else {
//     alert(userNum + " is an odd number")
// }

// Q: 10
// T > 40 too hot, T > 30 normal, T > 20 cool, T > 10 OMG so cool
// var userTemperature = parseInt(prompt("Enter the temperature of your area"))
// if (userTemperature > 40) {
//     alert("It is too hot outside.")
// } else if (userTemperature > 30) {
//     alert("The Weather today is Normal.")
// } else if (userTemperature > 20) {
//     alert("Today's Weather is cool.")
// } else if (userTemperature > 10) {
//     alert("OMG! Today's weather is so Cool.")
// }

// Q: 11
// var firstNum = parseInt(prompt("Please enter the first number"))
// var secondNum = parseInt(prompt("Please enter the second number"))
// var operator = prompt("Please enter the operation (+, -, *, /, %)")
// var result = eval(firstNum + operator + secondNum)
// alert("The result is " + result)


// chp 11 to 13

// Q: 1
// var strings = prompt("Enter a character")
// var i = 0
// var character = ''
// while (i <= strings.length) {
//     character = strings.charAt(i)
//     if (!isNaN(character * 1)) {
//         alert(character + " is a Number")
//     } else if (character == character.toUpperCase()) {
//         alert(character + " is an Uppercase Letter")
//     } else if (character == character.toLowerCase()) {
//         alert(character + " is a Lowercase Letter")
//     } else {
//         alert(character + " is a Special Character")
//     }
//     i++
// }

// Q: 2

// var init1 = parseInt(prompt("Enter the first number"))
// var init2 = parseInt(prompt("Enter the second number"))
// if (init1 > init2) {
//     alert(init1 + " is bigger than " + init2)
// } else if (init2 > init1) {
//     alert(init2 + " is bigger than " + init1)
// } else {
//     alert(init1 + " is equal to " + init2)
// }

// Q: 3
// var userNum = parseInt(prompt("Enter a number"))
// if (userNum > 0) {
//     alert(userNum + " is a positive number")
// } else if (userNum < 0) {
//     alert(userNum + " is a negative number")
// } else {
//     alert(userNum + " is zero")
// }

// Q: 4


// var userInput = prompt("Enter a character")
// if (userInput === "a" || userInput === "e" || userInput === "i" || userInput === "o" || userInput === "u") {
//     alert(userInput + " is a vowel")
// } else {
//     alert(userInput + " is not a vowel")
// }

// Q: 5

// var savedPassword = "pakistan123"
// var userPassword = prompt("Please enter your password")
// if (savedPassword === userPassword) {
//     alert("Correct! The password you entered matches the original password")
// } else {
//     alert("Incorrect password")
// }

// Q: 6

// var greeting
// var hour = 13
// if (hour < 18) {
//     greeting = "Good day"
// } else {
//     greeting = "Good evening"
// }
// alert(greeting)

// Q 7
// var userTime = parseInt(prompt("Enter the time in 24 hour format, like 1900 for 7pm"))
// if (userTime - 1200 >= 0) {
//     alert("the time is " + ((userTime - 1200) / 100) + "pm")
// } else {
//     alert("the time is " + (userTime / 100) + "am")
// }