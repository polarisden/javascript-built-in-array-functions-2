function isPalindrome(string) {
   return string === string.split('').reduce((acc,value) => value + acc)
}

//Example case
console.log(isPalindrome("reviver"));// true
console.log(isPalindrome("บวบ"));// true
console.log(isPalindrome("deliver"));// false

