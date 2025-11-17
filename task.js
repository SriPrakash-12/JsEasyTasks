
// Task 1: String Reversal

function reverseString() {
  const str = document.getElementById("stringInput1").value;
  document.getElementById("strResult").innerHTML = `Reversed: ${str.split('').reverse().join('')}`;
}


// Task 2: Prime Checker

function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i < num; i++) {
    if (num % i === 0) return false;
  }
  return true;
}

function checkPrime() {
  const num = parseInt(document.getElementById("numberInput").value);
  const result = isPrime(num);
  document.getElementById("primeResult").innerHTML = 
    result ? `${num} is a Prime Number ✅` : `${num} is not a Prime Number ❌`;
}


function removeDuplicates(arr) {
  return [...new Set(arr)];
}

function showUnique() {
  const input = document.getElementById("arrayInput1").value;
  const arr = input.split(",").map(item => item.trim()).filter(item => item !== "");
  const uniqueArray = removeDuplicates(arr);
  document.getElementById("uniqueResult").innerHTML = 
    `Unique Elements: [ ${uniqueArray.join(", ")} ]`;
}


// Task 4: Count Occurrences

function countOccurrences(arr) {
  const occurrences = {};
  arr.forEach(item => {
    occurrences[item] = (occurrences[item] || 0) + 1;
  });
  return occurrences;
}

function showOccurrences() {
  const input = document.getElementById("arrayInput2").value;
  const arr = input.split(",").map(item => item.trim()).filter(item => item !== "");
  const result = countOccurrences(arr);

  const resultDiv = document.getElementById("occurrenceResult");
  resultDiv.innerHTML = "<h3>Occurrences:</h3>";

  const list = document.createElement("ul");
  for (let key in result) {
    const li = document.createElement("li");
    li.textContent = `${key}: ${result[key]} times`;
    list.appendChild(li);
  }
  resultDiv.appendChild(list);
}


// Task 5: Palindrome Checker

function isPalindrome(str) {
  const cleaned = str.replace(/[^a-z0-9]/gi, '').toLowerCase();
  const reversed = cleaned.split('').reverse().join('');
  return cleaned === reversed;
}

function checkPalindrome() {
  const str = document.getElementById("stringInput2").value;
  const resultElement = document.getElementById("palindromeResult");

  if (isPalindrome(str)) {
    resultElement.innerHTML = `"${str}" is a Palindrome ✅`;
  } else {
    resultElement.innerHTML = `"${str}" is Not a Palindrome ❌`;
  }
}
