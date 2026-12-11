// let purchase =2000
// let discount = purchase > 5000 ? purchase*15/100 : console.log("no discount")
// console.log(discount)

// let user =false
// let admin = "loggedin"
// let ad= (user && admin === "loggedin") ? console.log("full access") :  admin === "loggedin" ? console.log("limited access") : console.log("No access")
// console.log(ad)

let isloggedin =true
let isadmin = false
let result =!isloggedin
? console.log("full access") :
isadmin ? console.log("limited access") :console.log("please log in")
console.log(result)  

let orders = 3000
let customer = "premium"
let fee=orders > 3000 && customer === "premium" ? console.log("your shipping is free") : console.log("your shipping is 250") 
console.log(fee)

let age =17
let idverified = true
let verification = age >18 && idverified ? console.log("assess granted") : console.log("assess declined")
console.log(verification)

let username =''
let namee = username ? console.log("welcome,",username) : console.log("guest user")
console.log(namee)  

let marks= 96
let Attendance = 90
let record = true

let schlp = marks >90 && Attendance >89 && record ? "merit scolarship" :
marks >80 && Attendance >89 && record ? "full scolarship" 
 : "Not eligible"
console.log(schlp)

let cartTotal = 7500;
let isPremium = true;
let couponApplied = true;
let discouunt= isPremium && couponApplied ? cartTotal*25/100 : isPremium  ? cartTotal*20/100 :!isPremium ? cartTotal*10/100 : "no discount"
let payable=cartTotal - discouunt
console.log(payable)

let isLoading = false;
let error = null;
let users = ["Ali", "Sara"];

function getGrade(score){
    if (score>90 && score < 100){ return 'A+'}
    else if (score >80 && score < 89) {return 'A'}
    else if (score>=70 && score < 79) {return 'B'}
    else if (score>60 && score < 69) {return 'C'}
      else if (score>=33 && score < 59) {return 'D'}
      else{
        return 'Anything else '
      }

}
console.log(getGrade(33))


//Rock paper scissor logic 
function rps(user,computer){
        if (user === computer) return "draw"

    if (user === "rock" && computer ==="scissor") return "User"
      if (user == "scissor" && computer =="paper") return "User"
       if (user == "scissor" && computer =="paper") return "user"

     return "computer"
}
console.log(rps("scissor","rock"))

let x=2
switch(x){
    case 2:
        console.log("Two")
        break;
          case 3:
        console.log("Three")
    
}//output will be Two Three (bug if break is missing )

//practice questions 
// for (let i=1;i<10;i++){
//     console.log(i)
// }
// let i =10;
// while(i>0){
//   console.log(i)
//   i--;
// }

// for(let i=1;i<21;i++){
//   if(i%2 ==0){
//   console.log(i)}
//   }

//   let n =1;
//   while(n<16){
//     if(n%2 !==0){
//       console.log(n);
      
//     }
//     n++;
//   }

  // for(let i=1;i<11;i++){
  //   console.log(`5 * ${i} = ${i*5}`) 
  // }

  // let sum=0
  // for(let i =1;i<101;i++){
  //   sum =sum+i
  // }
  // console.log(sum)
  // for (let i =1;i<51;i++){
  //   if(i%3===0)
  //     console.log(i)
  // }
// let val=prompt("give a number")
//   for(let n=1;n<=val;n++){
//     if(n%2==0){
//       console.log(`${n} is even`)
//     }
//     else
//       console.log(`${n} is odd`)
//   }
//count how many numbers btw 1 to 100 are divisible by 3 and 5
// let sum=0;
// for (let i =1;i<101;i++){
//   if(i%3===0 && i%5===0){
// sum ++;
//   }
 
// }
//  console.log(sum)
// for (let i =1;i<101;i++){
 
//   if(i%7==0)
//     break;
//    console.log(i)
// }
// for(let i=1;i<21;i++){
//   if(i%3===0)
//     continue;
//   console.log(i)
// }
// let count=0
// for (let i =1;i<100;i++){
//   if(i%2 !=0)
//    {
//     count++;
//      console.log(i)  
//    if(count==5)
//     break;
//    }
  

// }

// 1 se 10 num k product calculate krna
// let product=1;
// for (let i=1;i<10;i++){
// product =product*i;
// }
// console.log(product)

// let i=0;
// while(i<20){
//   console.log(i)
//   i++;
// }
// let i=1;
// do{
// console.log(i)
// i++;
// }while(i<6)
// for (let i =1;i<21;i++){

//   if(i===7)
//     continue;
//     console.log(i)
// }

// let val=prompt("enter number ")
// let fact=1;
// for(let i=1;i<=val;i++){
//   fact = fact*i;
// }
// console.log(fact)

// for (let i =1;i<101;i++){
//   if(i%3===0 && i%5===0)
//     console.log(i)
// }

//58329
//  let val=prompt("enter number ")

//  //isko tb tk chlana ha jb tk hmre pas 58234 -> 1 digit yani 5 ni ajta 
//  let count=0;
//  while(val!=0){
// val=Math.floor(val/10)
// count++;

//  }
//  console.log(count)

//sum of digits ko calculate krna ha -> 58143
// let val=prompt("enter number ")
//  let sum=0;

//  while(val!=0){
// var digit=(val%10)
// sum=sum+digit;
// val=Math.floor(val/10)
//  }
//  console.log(sum)


 //12345 ko reverse karke 54321 banao.
 //12345 % 10 -> 5 
 //1234%10 -> 4
//  let  pro=prompt("enter any number ")
//  let val=" "
//  while(pro!=0){
//   let digit=pro%10
//   val=val+digit
// pro=Math.floor(pro/10)
//  }
//  console.log(val)

//palindrome check krna
// let pro =Number(prompt("enter yours number"))
// let digi=pro
// let reverse=0
// while(pro!=0){
//   let digit=pro%10
//    reverse=reverse*10+digit
//    pro=Math.floor(pro/10)

// }
// if(reverse == digi){
//   console.log("it is palinrome")
// }else
//    console.log("it is not palinrome")

//Array [12, 45, 7, 89, 23] mein sab se bara number loop se find karo.

// let array=[12, 45, 7, 89, 23]

// let num=array[0]
// for(i=1;i<array.length;i++){
 
// if(num<array[i]){
 
//  num=num
// }
// else{
// num=array[i]
// }
// }
// console.log("the largest num is ",num)

// let array = [-2, 5, 0, -8, 9, 3];
// let positive=0
// let negative=0
// let zero =0
// for(i=0;i<array.length;i++){
//   if(array[i]>0){
//     positive++;
//   }else   if(array[i]<0){
//     negative++;
//   }else zero++
// }
// console.log("positive is ",positive)
// console.log("negative is ",negative)
// console.log("zero is ",zero)

// for(let i=1;i<101;i++){
//      if(i%3==0 && i%5==0) console.log("BuzzFizz")
//   else if(i%3==0) console.log("Fizz")
//   else if(i%5==0) console.log("Buzz")
  
//   else{
// console.log(i)
// }
// }

//[10, 20, 30, 40, 50] ke tamam elements ka sum find karo.

// let array=[10, 20, 30, 40, 50]
// let sum=0
// for(let i=0;i<array.length;i++){
//   sum=sum+array[i]
// }
// console.log(sum)

// let userno=8
// let array=[4, 19, 15, 16, 23, 42,8]
// // let no=array[0]
// for(let i=0;i<array.length;i++){
//   if(array[i]==userno)
//     console.log(i)
// }

//count the vowels
// let count=0
// let vowels=["a","e","i","o","u"]
// let word="javascript is amazing"
// for (let i=0;i<word.length;i++){
// if(vowels.includes(word[i]))
// count++
// }
// console.log(count)

//print reverse word
// let word="hello"
// let wor=""
// while(word!=""){
//   wor+=word[word.length-1];
// word=word.slice(0,-1)
// }
// console.log(wor)

//duplicate find kro
// let array=[2,4,6,4,8,2,4]
// let duplicate=array[0]
// for(let i=1;i<array.length;i++){
//   if(array[i]==duplicate){
//     console.log("duplicate is found: ",array[i])
//   }
// }

//Common Elements find kro
// let array1=[1,2,3,4]
// let array2=[3, 4, 5, 6]
// for(let i=0;i<array1.length;i++){
//  if(array2.includes(array1[i])){
//   console.log("duplicate is ",array1[i])
//  }
// }


//outer loop dkhy gy k kitny rows ayn gy 
//inner loop dkhy gy k stars kitny bar print hongy
//inner loop mn utny stars print hongy jitny hmre pas i ki value hogy 

// for(let i=1;i<6;i++){
//  let star=" "
//   for(let j =1;j<=i;j++)
  
//   { 
   
//     star=star+j; 
  
//   }
//   console.log(star)
// }

// for (let i=1;i<=4;i++){
//   let start=" "
//   for(let j=1;j<7;j++)
//  {
// start=start+"*"
//  }
  
// console.log(start)}

// for (let i =1;i<6;i++){
//   let name=" "
//   for(j=1;j<6;j++){
//      name =name+" "+i*j
//   }
//  console.log(name)
// }


//for(let i=1;i<101;i++){
//   if(i%3==0){
//     console.log(i)
//   }
// }

// let user=13
// let isprime=true
// for(let i=2;i<user;i++){
// if(user%i ==0){
//  isprime=false
// }
// }
// if(isprime ==true){
//   console.log("it is a prime number")
// }else 
//     console.log("it is not a prime number")

// for(let i=2;i<101;i++){
//   let isprime=true
//   for(let j=2;j<i;j++){
//     if(i%j ==0)
//       isprime=false
//   }
//   if(isprime==true)
//     console.log(i)
// }

//fibonacci series
//  let a=0;
//  let b=1;
//   let next;
// console.log(a)
// console.log(b)
// for(let i=0;i<13;i++){

// next=a+b

// console.log(next)
// a=b
// b=next
// }

//finding arm strong number
// let number=786
// let sum=0
// let arm=0
// let digit=""
// let digi=0
// let newno=number
// let newn=number
// while(number!=0){
//  digit += number%10
//  number=Math.floor(number/10)
//  sum++


// }
// while(newno!=0){
// digi=newno%10
// newno=Math.floor(newno/10)
// arm=arm+digi**sum
// }
// if(arm==newn){
//   console.log("it is an armstrong number")
// }else
//     console.log("it is not an armstrong number")

//greatest common divisor

// let a=20
// let b=24
// let divisor=0
// for(let i=0;i<21;i++){
//   if(a%i==0 && b%i==0){
// divisor=i
//   }
// }
// console.log("GCD is",divisor)

//build second largest
// let a=[10,50,30,50,80,40,70]
// let largest=a[0]
// let secondlargest=0
// for(let i=1;i<a.length;i++){
//   if(a[i]>largest){
// secondlargest=largest
// largest=a[i]
//   }else
//  {   secondlargest=a[i]
//     largest=largest}
// }
// console.log("secondlargestnumber is ",secondlargest)

//bubble sort -> nested loop se ascending order mn solve krna ha 
// let arr=[3,4,9,0,7]
// let a=0
// for(let i=0;i<arr.length;i++){
//   for(let j=0;j<arr.length-1;j++){
// if(arr[j]>arr[j+1]){
//   a=arr[j+1]
//   arr[j+1]=arr[j]
// arr[j]=a
// }
//   }
// }
// console.log(arr)

//frequency counter
// let arr=[1,2,2,3,1,2,4]
// let count=1
// let visited=[]
// for(let i=0;i<arr.length;i++){
  
//    if(visited[i]==true){
//     continue;
//   }
// for(let j=i+1;j<arr.length;j++){
 
// if(arr[i]==arr[j])
// { 
   
//   count++
// visited[j]=true}
  

// }

// console.log("frequency of ",arr[i],"is", count)
// count=1
// }

//Nested loops se 5×5 hollow square print karo, jisme sirf border par stars hon

// for(let i=0;i<5;i++){
//   let star=""
//   for(let j=0;j<5;j++){
// if(i==0 || i==4){
//   star=star+"*"

// }else{
//   if(j==0 || j==4){
//      star=star+"*"
 
//   }
//   else{
//          star=star+" "

//   }
// }
//   }
//     console.log(star)
// }

//Nested loops se 5 rows wala centered star pyramid aur uska inverted version bana kar diamond complete karo.
// for(let i=0;i<5;i++){
//   let row=""
//   let space=""
//   let star=""
//   for(let j=0;j<4-i;j++){
//     space=space+" "
//   }
//   for(let k=space+1;k<=(2*i)+1;k++){
//     star=star+"*"
//   }
//   row =space+star
//   console.log(row)
// }

// for(let i=0;i<5;i++){
//   let row=""
//   let space=""
//   let star=""
//   for(let j=0;j<i;j++){
//     space=space+" "
//   }
//   for(let k=space+1;k<=9-(2*i);k++){
//     star=star+"*"
//   }
//   row =space+star
//   console.log(row)
// }

//Starting balance 10000 hai. Transactions ki array di gayi hai:
// let balance=10000
// let arr=[ -500, 2000, -1200, -300, 500 ]
// for(let i=0;i<arr.length;i++){
//   balance=balance+arr[i]
// }
// console.log(balance)

// let arr=[78,92,35,88,61,29,95]

// let sum=0
// for(let i=0;i<arr.length;i++){
// sum=sum+arr[i]
// }
// let average=Math.floor(sum/arr.length)
// console.log("average is: ",average)

// let max=arr[0]
//  for(let i=1;i<arr.length;i++){
//   if(arr[i]>max)
//    max=arr[i]

//  }
//  console.log("maximum is: ",max)

// let min=arr[0]
//  for(let i=1;i<arr.length;i++){
//   if(arr[i]<min)
//    min=arr[i]

//  }
//  console.log("minimum is: ",min)

// let passcount=0
//  for(let i=0;i<arr.length;i++){
//   if (arr[i]>40){
//     passcount++;
//   }
//  }
//  console.log("passcount is: ",passcount)
//  let failcount=0
//  for(let i=0;i<arr.length;i++){
//   if (arr[i]<40){
//     failcount++;
//   }
//  }
//   console.log("failcount is: ",failcount)

//dicount calculate krna 
// let arr=[1200, 2500, 800, 1500]
// let total=0
// for(let i=0;i<arr.length;i++){
// total=total+arr[i]
// }
// console.log(total)
// let discount=0
// if(total >5000){
// discount=total*10/100
// }
// console.log("total payable income is: ",total-discount)

// let correctpass="JS123"
// let loggedIn=false
// let pass=prompt("enter password")

// if(pass===correctpass){
// console.log("entered correct password")
// }else{
  
// for(let i=0;i<3;i++){
// let acc= prompt("enter again")
// if(acc ===correctpass){
//   console.log("entered correct password")
//   loggedIn=true
//   break;
// }
// }
// if(loggedIn==false){
//   console.log("your account locked temporarily")
// }
// }
// let secret=37
// let arr=[20, 50, 40, 37]
// for(let i=0;i<arr.length;i++){
//   if(arr[i]==37)
//     console.log("correct")
//   else if(arr[i]>37)
//     console.log("too high")
//   else 
//         console.log("too low")
// }

//nested loop mn hr row k sum
// let arr=[
//   [1, 2, 3],
//   [4, 5, 6],
//   [7, 8, 9]
// ]
// let sum=0;
// for(let i=0;i<arr.length;i++){
// for(let j=0;j<arr.length;j++){
// sum=sum+arr[i][j]
// }
// console.log(sum)
// sum=0
// }

//Usi 3×3 matrix ke main diagonal elements ka sum find karo.
// let sum=0;
// for(let i=0;i<arr.length;i++){
// for(let j=i;j<=i;j++){
// sum=sum+arr[i][j]

// }

// }
// console.log(sum)

//Array [1, 2, 2, 3, 4, 4, 5] se duplicate values hata kar unique array banao. 
// Is challenge mein Set, filter aur includes use kiye baghair loops use karo
// let arr=[1, 2, 2, 3, 4, 4, 5] 
// let array=[]
// let visited=[]
// for(let i=0;i<arr.length;i++){
// if(visited[i]==true){
//   continue
// }

// for(let j=i+1;j<arr.length;j++)
//  {
  
// if(arr[i]==arr[j]){
//   visited[j]=true

// }

//  }
//  console.log(array.push(arr[i]))

// }

//String "aaabbccccdd" ko loop se "a3b2c4d2" mein convert karo.
// let string="aaabbccccdd"
// let count=1;
// let alpha=""
// let alph=""
// for(let i=0;i<string.length;i++){
//   if(string[i]==string[i+1]){
// alpha =string[i]
// count++
 
//   }else{
//     alph +=alpha +count
   
    
//     count=1
//     continue
//   }
// }
//  console.log(alph)
// let sum=0
// let  sales = [1200, 800, 2500, 1200, 3000, 800, 1700];
// for(let i=0;i<sales.length;i++){
//   sum =sum+sales[i]
// }
// console.log("total sales is: ",sum)
// //highest value
// let highest=sales[0]
// for(let i=1;i<sales.length;i++){
//   if(sales[i]>highest)
//     highest=sales[i]
// }
// console.log("highest is: ",highest)

// let smallest=sales[0]
// for(let i=1;i<sales.length;i++){
//   if(sales[i]<smallest)
//     smallest=sales[i]
// }
// console.log("smallest is: ",smallest)

// let count=0
// for(let i=0;i<sales.length;i++){
//   if(sales[i]>1000)
//    count++
// }
// console.log("sales above 1000 is ",count)

//har distinct sale ki frequency calculate krny ha 
// let visited=[]
// let count=1
// for(let i=0;i<sales.length;i++){
//   if(visited[i]==true){
//     continue
//   }
//  for(let j=i+1;j<sales.length;j++){
//   if(sales[i]==sales[j]){
//     visited[j]=true
//     count++

//   }

// } 
//  console.log("the frequency of ",sales[i]," is ",count)
//  count=1
// }
// let a=0
// for(let i=0;i<sales.length;i++){
// for(let j=0;j<sales.length-1;j++){
//   if(sales[j+1]>sales[j]){
// a=sales[j]
// sales[j]=sales[j+1]
// sales[j+1]=a
//   }
// }
// }
// console.log(sales)

// function add(...val){
//  console.log(val)
// }
// add(1,2,3,4,5,6,7)
// greet()
// function greet(){
//   console.log("hello")
// }

// let multiply=(a,b)=>{
//   return a*b
// }

//  function score(...val){
//   let total=0
//   val.forEach(function(score){
// total=total+score
//   })
//   return total;
//  }
//  console.log(score(1,2,3,44,5,5,5,9))


// function checkage(age){
//   if(age<18) return "too young"
//   return "allowed"
// }
// console.log(checkage(7))

// function f(){
//   return;
// }
// console.log(f())

// function hello(val){
// val()
// }
// hello(function(){
//   console.log("how are you")
// })

// let total=0
// function addtotal(num){
// let newtotal=total
// newtotal+=num
// }
// function outer(){
//   let count=0
//   return function(){
//     count++
//     console.log(count)
//   }
// }
// const counter=outer()
// counter()
// counter()

(function init(){
  console.log("initialized")
})()