/**    count the number of properties
 * let student = {
    name: 'Ariana Grande',
    age: 21,
    city: 'Gaibandha',
    isStudent: true
};
 */

let student = {
    name: 'Ariana Grande',
    age: 21,
    city: 'Gaibandha',
    isStudent: true
};

console.log(student)
let key = Object.keys(student);
console.log(key)
 let count=0;
 for(let keys of key)
    count++;
console.log(count)