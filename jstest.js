// 1.Print grade based on marks
// let mark=49
// if(mark>=90){
//     console.log("Mark= "+mark+"---"+"Grade S")
// }
// else if(mark>=80){
//     console.log("Mark= "+mark+"---"+"Grade A")
// }
// else if(mark>=70){
//     console.log("Mark= "+mark+"---"+"Grade B")
// }
// else if(mark>=60){
//     console.log("Mark= "+mark+"---"+"Grade C")
// }
// else if(mark>=55){
//     console.log("Mark= "+mark+"---"+"Grade D")
// }
// else if(mark>=50){
//     console.log("Mark= "+mark+"---"+"Grade E")
// }else{
//     console.log("Mark= "+mark+"---"+"Reappear")
// }
// ---------------------------------------------------------------------------------------------------------------------------------------------------------
// 2.Check if the year is leap year or not
// let year=2024
// let result=(year%4==0)?"Leap Year":"Not a Leap Year"
// console.log("year= "+year+"->"+result)
// ----------------------------------------------------------------------------------------------------------------------------------------------------
// 3.Simple Calculator using switch case
// let x=3090
// let y=9000
// let operator="-"
// switch(operator){
//     case "+":
//         console.log("Addition="+(x+y))
//         break
//     case "-":
//         console.log("Subtraction="+(x-y))
//         break
//     case "*":
//         console.log("Multiplication="+(x*y))
//         break
//     case "/":
//         console.log("Division="+(x/y))
//         break
//     case "%":
//         console.log("Modulus="+(x%y))
//         break
//     default:
//         console.log("Invalid Symbol")
//         break
// }
// ----------------------------------------------------------------------------------------------------------------------------------------
// 4.check if the character is vowel or consonant
// let char="v"
// if(char === "a"|| char === "e"|| char === "i"|| char === "o"|| char==="u"){
//     console.log("It is a Lowercase Vowel")
// }else{
//     console.log("It is a LowerCase Consonant")
// }
// ----------------------------------------------------------------------------------------------------------------------------------------------------
// 5.Find sum of first 10 numbers
// let n=10
// let sum=0
// for(let i=1;i<=10;i++){
//     sum+=i
// }
// console.log("Sum of first 10 numbers="+sum)
// -------------------------------------------------------------------------------------------------------------------------------------------------------
// 6.Function to check Prime Number or not(Boolean Logic->True->Prime Number,False->Not a prime Number)
// function isPrime(num){
//     if(num<=1){
//     return false
// }
// for(let i=2;i<=num;i++){
//     if(num%2===0){
//         return false
//     }
// }
// return true
// }
// console.log(isPrime(153))
// console.log(isPrime(7))
// ----------------------------------------------------------------------------------------------------------------------------------
// 7.Function to Reverse a Number
// function reverseNumber(num){
//     let rev=0
//     while(num!==0){
//         let digit=num%10
//         rev=rev*10+digit
//         num=Math.floor((num/10))
//     }
//     return rev
// }
// console.log("Reversed Number="+reverseNumber(121915))
// -------------------------------------------------------------------------------------------------------------------------------------------
// 8.count occurrence of a character
// function countChar(s, c) {
//     let count = 0;
//     for (let i = 0; i < s.length; i++) {
//         if (s[i] === c) {
//             count++;
//         }
//     }
//     return count;
// }
// console.log(countChar("Vengadesan", "n"))
// ----------------------------------------------------------------------------------------------------------------------------------------------
// 9.Capitalize the first letter of each word
// let sentence = "full stack development"
// let words = sentence.split(" ")
// let result = ""
// for (let i = 0; i < words.length; i++) {
//     let word = words[i]
//     let capitalWord = word.charAt(0).toUpperCase() + word.slice(1)
//     result += capitalWord + " "
// }
// console.log(result.trim())
// -----------------------------------------------------------------------------------------------------------------------------------
// 10.Generate Random Password 4 digit and 6 Digit otp
//  4 digit otp
// let r=Math.floor(Math.random()*10000)+1
// console.log(r)

//  6 digit otp
// let ra=Math.floor(Math.random()*1000000)+1
// console.log(ra)
// ------------------------------------------------------------------------------------------------------------------------------------
// 11.Generate Random Password
// let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%"
// let password = ""
// for (let i = 0; i < 6; i++) {
//     password += chars[Math.floor(Math.random() * chars.length)]
// }
// console.log(password)
// ---------------------------------------------------------------------------------------------------------------------------------------
// 12.Reverse a String
// let s="Kit Kat"
// let rev=""
// for(let i=s.length-1;i>=0;i--){
//     rev+=s.charAt(i)
// }
// console.log(rev)
// -------------------------------------------------------------------------------------------------------------------------------------------
// 13.Factorial of a number
// let fact=1
// let n=7
// for(let i=1;i<=n;i++){
//     fact*=i
// }
// console.log(fact)
// -----------------------------------------------------------------------------------------------------------------------------------------
// 14.count vowels in a string
// let str = "springboot";
// let count = 0;
// for (let i = 0; i < str.length; i++) {
//     let ch = str[i];
//     if (ch === 'a' ||ch === 'e' ||ch === 'i' || ch === 'o' || ch === 'u') {
//         count++;
//     }
// }
// console.log("Number of vowels:", count);
// ----------------------------------------------------------------------------------------------------------------------------------------
// 15.check if a number is palindrome or not
// let num=65
// let temp=num
// let rev=0
// while(num>0){
//     let digit=num%10
//     rev=rev*10+digit
//     num=Math.floor(num/10)
// }
// console.log((temp==rev)?"Palindrome Number":"Not a Palindrome Number")
// -----------------------------------------------------------------------------------------------------------------------------------
// 16.Count the Number of digits in a number
let num=121519
let count=0
while(num>0){
    count++
    num=Math.floor(num/10)
}
console.log("Number of Digits in a number:"+count)


