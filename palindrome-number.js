/*
* @param number
@return boolean

Single digit is always palindrome number
*/
function palindromeNumber(num) {
  let reverse = 0, temp = num;
  while (temp !== 0) {
        let lastDigit = temp % 10;
        reverse = reverse * 10 + lastDigit;
        temp = Math.floor(temp / 10);
  }
  return num === reverse;
}

console.log(palindromeNumber(898)); // true
console.log(palindromeNumber(89)); // false
