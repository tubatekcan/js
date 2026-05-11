const a=10;
const b=20;


function sum (a, b) {
  return a + b;
  console.log('This will never be executed');
}
/////////////
function sum(a,b){
    return a+ b
}

console.log(multiply(2, 4));
console.log(sum(3, 2));
//////////


//////////////////
function getCharStr(str){
    return str.length;
}
console.log(getCharStr('Hello World'));
console.log(getCharStr('Hello Worldddddddddddddddddddddd'));
console.log(getCharStr('Hellosssssssss Worldsssssssssssssss'));
//////////////

function getLastCharacter(name) {
//return name[name.length -1]
return name.at(-1)
}

// Sample usage - do not modify
console.log(getLastCharacter("Sam")); // "m"
console.log(getLastCharacter("Alex")); // "x"
console.log(getLastCharacter("Charley")); // "y"
/////////

function skipFirstCharacter(text) {
return text.substring(1,5)
}

// Sample usage - do not modify
console.log(skipFirstCharacter("Xcode")); // "code"
console.log(skipFirstCharacter("Hello")); // "ello"

///////////

