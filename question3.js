function greetUser(name){
    return 'WELLCOME TO TECHCRUSH,$ {name}!';
}
const myName = "subomi";
const message = greetUser(myName);
console.log.apply(message);
