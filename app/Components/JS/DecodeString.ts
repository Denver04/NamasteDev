function decodeSecretCode(s: string) {
  // your solution
  let result = "";
  for (let i = 0; i < s.length; i += 2){
    result += String.fromCharCode(s.charCodeAt(i) + Number(s[i+1]))
  }
  console.log(result);
  return result;
  
}

module.exports = { decodeSecretCode };