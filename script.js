// Kalkulyatorning logikasi bevosita HTML faylida (onclick hodisasida eval yordamida) yozib ketildi.
// Ushbu script fayli kelajakdagi murakkablashuvlar uchun ochiq qoldirildi.
console.log("Calculator is completely handled inline to show simple vanilla logic!");
// Agar klaviatura orqali boshqarish qo'shilmoqchi bo'lsa, bu yerda qo'shish mumkin.
document.addEventListener('keydown', function(event) {
    const display = document.getElementById('display');
    const validKeys = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '+', '-', '*', '/', '.', 'Enter', 'Backspace', 'Escape'];
    
    if (validKeys.includes(event.key)) {
        if (event.key === 'Enter') {
            display.value = eval(display.value);
        } else if (event.key === 'Backspace') {
            display.value = display.value.toString().slice(0,-1);
        } else if (event.key === 'Escape') {
            display.value = '';
        } else {
            display.value += event.key;
        }
    }
});
