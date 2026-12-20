//bill.js - გადავანაწილოთ თანხა მეგობრებში 
const billtext = 87;
const friends = 3
const wallet = 25 
const bill = Number(billtext)
const leftover = bill % friends 
const share = (bill - leftover) / friends;
console.log(`Each friend should pay: ${share} GEL`);
console.log(`Leftover amount: ${leftover} GEL`); 
const isEven = friends % 2 === 0;
console.log(`Is the number of friends even? ${isEven}`);
const canPay = wallet >= share && bill > 0 
console.log(`Can I pay my share? ${canPay}`);
Number("ten") // NaN რადგან "ten" არ არის რიცხვი, ამიტომაც Number("ten") დაბრუნებს NaN (Not a Number).
console.log(Number("ten"));