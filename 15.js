function showResult(text) {
    console.log(text);
    document.getElementById('outputBox').innerText = text;
}

function saveProfile() {
    const firstNameInput = document.getElementById('firstNameInput');
    const lastNameInput = document.getElementById('lastNameInput');
    const codeInput = document.getElementById('codeInput');

    const nameVal = firstNameInput.value.trim();
    const lastNameVal = lastNameInput.value.trim();

    if (nameVal !== '' || lastNameVal !== '') {
        document.getElementById('cardName').innerText = 'Name: ' + nameVal;
        document.getElementById('cardLastName').innerText = 'Last name: ' + lastNameVal;
        document.getElementById('profileCard').classList.remove('hidden');

        firstNameInput.value = '';
        lastNameInput.value = '';
        codeInput.value = '';
    }
}

function task1() {
    const ageInput = prompt('შეიყვანეთ თქვენი ასაკი:');
    const usernameInput = prompt('შეიყვანეთ მომხმარებლის სახელი (username):');

    const age = Number(ageInput);
    const username = usernameInput ? usernameInput.trim() : '';

    if (ageInput === null || ageInput.trim() === '' || isNaN(age) || age <= 0 || username === '') {
        showResult('Invalid data');
    } 
    else if (age < 18) {
        showResult('Registration blocked');
    } 
    else if (username.length < 2) {
        showResult('Username too short');
    } 
    else {
        showResult('Registration successful');
    }
}

function task2() {
    const initialPrice = Math.floor(Math.random() * (300 - 20 + 1)) + 20;
    const hasPromoCode = confirm(პროდუქტის საწყისი ფასია: ${initialPrice} ₾.\nგაქვთ თუ არა ფასდაკლების კოდი?);

    let discountPercent = 0;

    if (hasPromoCode) {
        if (initialPrice > 200) {
            discountPercent = 25;
        } else if (initialPrice >= 100 && initialPrice <= 200) {
            discountPercent = 15;
        } else {
            discountPercent = 5;
        }
    }

    const discountAmount = (initialPrice * discountPercent) / 100;
    const finalPrice = initialPrice - discountAmount;

    if (hasPromoCode) {
        showResult(
            საწყისი ფასი: ${initialPrice} ₾\n +
            ფასდაკლება (${discountPercent}%): -${discountAmount.toFixed(2)} ₾\n +
            საბოლოო გადასახდელი თანხა: ${finalPrice.toFixed(2)} ₾
        );
    } else {
        showResult(
            ფასი უცვლელია.\n +
            საწყისი ფასი: ${initialPrice} ₾\n +
            ფასდაკლება: 0 ₾\n +
            საბოლოო გადასახდელი თანხა: ${initialPrice} ₾
        );
    }
}

function task3() {
    const rawMessage = prompt('შეიყვანეთ ტექსტური შეტყობინება:');

    if (rawMessage === null) return;

    const cleanMessage = rawMessage.trim();

    if (cleanMessage.includes('http') || cleanMessage.includes('!!!')) {
        showResult('Spam detected');
    } 
    else if (cleanMessage.length < 10) {
        showResult('Message too short');
    } 
    else {
        showResult('Message approved');
    }
}

function task4() {
    const code = Math.floor(Math.random() * (999999 - 100000 + 1)) + 100000;

    const isEven = code % 2 === 0;
    const isGreaterThan500k = code > 500000;

    const parityText = isEven ? 'ლუწი' : 'კენტი';
    const status = (isEven && isGreaterThan500k) ? 'Strong code' : 'Weak code';

    showResult(
        გენერირებული კოდი: ${code}\n +
        ტიპი: ${parityText}\n +
        შედეგი: ${status}
    );
}