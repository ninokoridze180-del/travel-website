function task1() {
    var birthDateVar = '01.01.2010';
    let birthDateLet = '01.01.2010';
    const birthDateConst = '01.01.2010';

    console.log('1. დაბადების თარიღები:', birthDateVar, birthDateLet, birthDateConst);
}

function task2() {
    let firstName = prompt('შეიყვანეთ თქვენი სახელი:');
    let lastName = prompt('შეიყვანეთ თქვენი გვარი:');

    if (firstName && lastName) {
        document.write(<h2>გამარჯობა, ${firstName} ${lastName}!</h2>);
    }
}

function task3() {
    let a = Number(prompt('შეიყვანეთ პირველი რიცხვი (a):', '15'));
    let b = Number(prompt('შეიყვანეთ მეორე რიცხვი (b):', '7'));
    let c = a - b;

    console.log(3. სხვაობა (${a} - ${b} = c):, c);
}

function task4() {
    let userName = prompt('შეიყვანეთ სახელი:');
    if (userName) {
        alert('გამარჯობა ' + userName);
    }
}

function task5() {
    const num = 10;
    const num1 = '10';

    console.log('5. num ტიპი:', typeof num);
    console.log('5. num1 ტიპი:', typeof num1);

    console.log('5. არამკაცრი შედარება (==):', num == num1);   // true
    console.log('5. მკაცრი შედარება (===):', num === num1);    // false (თქვენს კოდში აქ ოთხი ტოლობა ==== გეწერათ, რაც შეცდომაა)
}

function task6() {
    let count = 1;
    count++;

    console.log('6. count-ის ახალი მნიშვნელობა:', count);
}
