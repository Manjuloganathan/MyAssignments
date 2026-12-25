 function fibonacci(n: number):number{

 let a = 0;
 let b = 1;

 for (let i = 0; i < n; i++) {
 [a, b] = [b, a + b];
 }

 return a;
 }

 function factorial(s:number):number
{
 let result = 1;

 for (let i = 2; i <= s; i++) {
 result *= i;
 
 }
 return result;
}

console.log(factorial(5))
console.log(fibonacci(5))

