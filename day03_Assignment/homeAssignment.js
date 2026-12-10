//Example 1

let s = "Hello World";

let splitArray = s.split(" ");

let word = splitArray[splitArray.length -1];

lastword = word.length;

console.log("The lastword is", word, "with the length", lastword);

// Example 2

lastWordLength(" fly me  to  the moon ")

function lastWordLength(w) {

  let trimArray = w.trim(" ");

  let words = trimArray.split(" ");

  let endWord = words[words.length - 1];
  
  let length = endWord.length;

  return length;
}
console.log("The lastword is moon with the length",lastWordLength(" fly me  to  the moon "));

//Example 3


function isAnagram(str1 , str2) {

    let sortedString1 = str1.split("").sort().join("");

    let sortedString2 = str2.split("").sort().join("");

    return sortedString1 === sortedString2;

    
}

console.log(isAnagram("listen", "silent"));
console.log(isAnagram("Hello", "World"));