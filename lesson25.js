function task1() {
  const num1 = Number(prompt("შეიყვანეთ პირველი რიცხვი:"));
  const operator = prompt("შეიყვანეთ ოპერაცია (+, -, *, /, %):");
  const num2 = Number(prompt("შეიყვანეთ მეორე რიცხვი:"));

  let result;

  switch (operator) {
    case "+":
      result = num1 + num2;
      alert("შედეგი: " + result);
      break;
    case "-":
      result = num1 - num2;
      alert("შედეგი: " + result);
      break;
    case "*":
      result = num1 * num2;
      alert("შედეგი: " + result);
      break;
    case "/":
      result = num1 / num2;
      alert("შედეგი: " + result);
      break;
    case "%":
      result = num1 % num2;
      alert("შედეგი: " + result);
      break;
    default:
      console.error("არასწორი ოპერაცია");
  }
}

function task2() {
  const userPassword = prompt("შეიყვანეთ პაროლი:");
  const correctPassword = "admin123";

  if (userPassword === correctPassword) {
    const isConfirmed = confirm("გსურთ შესვლა?");
    if (isConfirmed) {
      console.log("წარმატებით შეხვედით");
    }
  } else {
    console.warn("არასწორი პაროლი");
  }
}

function task3() {
  const input = prompt("შეიყვანეთ რიცხვი:");
  const num = Number(input);

  console.log("ტიპი:", typeof num);

  if (num > 0) {
    console.log("რიცხვი დადებითია");
  } else if (num < 0) {
    console.log("რიცხვი უარყოფითია");
  } else {
    console.log("რიცხვი არის ნული");
  }

  if (num % 2 === 0) {
    console.log("რიცხვი ლუწია");
  } else {
    console.log("რიცხვი კენტია");
  }

  if (num > 10 && num < 100) {
    console.log("რიცხვი 10-ზე მეტია და 100-ზე ნაკლებია: true");
  } else {
    console.log("რიცხვი 10-ზე მეტია და 100-ზე ნაკლებია: false");
  }
}

function task4() {
  const originalPrice = 100;
  const age = Number(prompt("შეიყვანეთ თქვენი ასაკი:"));
  let finalPrice;

  if (age < 18) {
    finalPrice = originalPrice * 0.8; 
  } else if (age >= 65) {
    finalPrice = originalPrice * 0.7; 
  } else {
    finalPrice = originalPrice * 0.9; 
  }

  const priceMessage = age >= 18 ? "ზრდასრული ფასი" : "ბავშვის ფასი";
  const outputText = `${priceMessage}: ${finalPrice} ლარი`;

  alert(outputText);
  document.write(outputText);
}

function task5() {
  const score = Number(prompt("შეიყვანეთ ქულა (0-100):"));

  if (score > 100 || score < 0 || isNaN(score)) {
    console.error("არასწორი ქულა");
  } else if (score >= 90) {
    alert("ფრიადი");
  } else if (score >= 80) {
    alert("ძალიან კარგი");
  } else if (score >= 70) {
    alert("კარგი");
  } else if (score >= 60) {
    alert("დამაკმაყოფილებელი");
  } else {
    alert("ჩაჭრილი");
  }
}
