// Problem 1: Reverse a String
function reverseString(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

console.log("Problem 1:");
console.log(reverseString("hello")); // Output: "olleh"
console.log("---");


// Problem 2: Count Vowels in a String
function countVowels(str) {
  const vowels = "aeiouAEIOU";
  let count = 0;
  
  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i])) {
      count++;
    }
  }
  return count;
}

console.log("Problem 2:");
console.log(countVowels("programming")); // Output: 3
console.log("---");


// Problem 3: Check for Palindrome
function isPalindrome(str) {
  const cleanStr = str.toLowerCase();
  let left = 0;
  let right = cleanStr.length - 1;
  
  while (left < right) {
    if (cleanStr[left] !== cleanStr[right]) {
      return false;
    }
    left++;
    right--;
  }
  return true;
}

console.log("Problem 3:");
console.log(isPalindrome("madam")); // Output: true
console.log(isPalindrome("hello")); // Output: false
console.log("---");


// Problem 4: Find the Maximum Number
function findMax(arr) {
  let max = arr[0];
  
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}

console.log("Problem 4:");
console.log(findMax([5, 1, 9, 3])); // Output: 9
console.log("---");


// Problem 5: Remove Duplicates from an Array
function removeDuplicates(arr) {
  const unique = [];
  
  for (let i = 0; i < arr.length; i++) {
    let isDuplicate = false;
    
    for (let j = 0; j < unique.length; j++) {
      if (arr[i] === unique[j]) {
        isDuplicate = true;
        break;
      }
    }
    
    if (!isDuplicate) {
      unique.push(arr[i]);
    }
  }
  return unique;
}

console.log("Problem 5:");
console.log(removeDuplicates([1, 2, 2, 3, 4, 4])); // Output: [1, 2, 3, 4]
console.log("---");


// Problem 6: Sum of All Numbers in an Array
function sumArray(arr) {
  let sum = 0;
  
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}

console.log("Problem 6:");
console.log(sumArray([1, 2, 3, 4])); // Output: 10
console.log("---");


// Problem 7: Find Even Numbers in an Array
function findEvenNumbers(arr) {
  const evens = [];
  
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      evens.push(arr[i]);
    }
  }
  return evens;
}

console.log("Problem 7:");
console.log(findEvenNumbers([1, 2, 3, 4, 5, 6])); // Output: [2, 4, 6]
console.log("---");


// Problem 8: Capitalize First Letter of Each Word
function capitalizeWords(str) {
  let result = "";
  let capitalizeNext = true;
  
  for (let i = 0; i < str.length; i++) {
    if (str[i] === " ") {
      result += str[i];
      capitalizeNext = true;
    } else {
      if (capitalizeNext) {
        result += str[i].toUpperCase();
        capitalizeNext = false;
      } else {
        result += str[i];
      }
    }
  }
  return result;
}

console.log("Problem 8:");
console.log(capitalizeWords("hello world")); // Output: "Hello World"
console.log("---");


// Problem 9: Find the Factorial of a Number
function factorial(n) {
  let result = 1;
  
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}

console.log("Problem 9:");
console.log(factorial(5)); // Output: 120
console.log("---");


// Problem 10: PingPong Challenge
function pingPong() {
  const result = [];
  
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      result.push("PingPong");
    } else if (i % 3 === 0) {
      result.push("Ping");
    } else if (i % 5 === 0) {
      result.push("Pong");
    } else {
      result.push(i);
    }
  }
  return result;
}

console.log("Problem 10:");
console.log(pingPong().join(", "));
// Output: 1, 2, Ping, 4, Pong, Ping, 7, 8, Ping, Pong, 11, Ping, 13, 14, PingPong, 16, 17, Ping, 19, Pong