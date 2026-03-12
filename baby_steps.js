const add = (a = 0, b) => a + b;

// const sifj = ['ifjr', 'ifmf', 'ijinfm', 'iveve'];

// console.log(sifj.length);
let sum = 0;
const processLength = process.argv.length - 1;

for (let index = 2; index <= processLength; index++) {
    const currentNumber = Number(process.argv[index]);
    // console.log('currentNumber: ' + currentNumber);
    sum = add(sum, currentNumber);
    // console.log('sum: ' + sum);
}

console.log(sum);