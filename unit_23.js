
// Task 1 ============================================
/* Создайте функцию t1 которая записывает  в LS  ключ 5 со значением 11. Проверьте что происходит при повторном вызове функции. Запускается ф-я по кнопкуе b-1. */

function t1() {
    localStorage.setItem('5', 11)
    console.log('5:11')
}
document.querySelector('.b-1').onclick = t1;
// ваше событие здесь!!!

// Task 2 ============================================
/* Создайте функцию t2 которая записывает  в LS  массив a2 = [7,6,5]. Ключ a2. Проверьте что происходит при повторном вызове функции. Запускается ф-я по кнопкуе b-2. */

function t2() {
const a2 =  [7,6,5];
localStorage.setItem('a2', JSON.stringify(a2))
console.log('Массив преобразуется в строку')
}
document.querySelector('.b-2').onclick = t2;
// ваше событие здесь!!!


// Task 3 ============================================
/*  При нажатии кнопки t3 выведите из LS сохранненный массив a2. Выведите в out-3 в формате ключ пробел значение перенос строки.  */

function t3() {
let out = document.querySelector('.out-3');
let data = localStorage.getItem('a2');
out.innerHTML = '';
    if (data) {
        let arr = JSON.parse(data);
        arr.forEach((item, index) => {
            out.innerHTML += index + ' ' + item + '<br>';
        });
    } else {
        out.innerHTML = 'Массив a2 не найден';
    }
}
document.querySelector('.b-3').onclick = t3;
// ваше событие здесь!!!


// Task 4 ============================================
/*  Создайте функцию t4 которая записывает  в LS  массив a4 = {hello: world, hi:mahai}. Ключ a4. Проверьте что происходит при повторном вызове функции. Запускается ф-я по кнопкуе b-4.*/

const a4 = { hello: 'world', hi: 'mahai' };

function t4() {
localStorage.setItem('a4', JSON.stringify(a4));
console.log('объект a4 записан');
}
document.querySelector('.b-4').onclick = t4;
// ваше событие здесь!!!

// Task 5 ============================================
/*   При нажатии кнопки b-5 выведите из LS сохранненный массив a4. Выведите в out-5 в формате ключ пробел значение перенос строки. */

function t5() {
let out = document.querySelector('.out-5');
let data = localStorage.getItem('a4');
out.innerHTML = '';
    if (data) {
        let obj = JSON.parse(data);
        for (let key in obj) {
            out.innerHTML += key + ' ' + obj[key] + '<br>';
        }
    } 
    else {
        out.innerHTML = 'Объект a4 не найден';
    }
}
document.querySelector('.b-5').onclick = t5;
// ваше событие здесь!!!

// Task 6 ============================================
/*  Создайте функцию t6 которая очищает весь LS. Запуск по кнопке b-6*/

function t6() {
localStorage.clear()
}
document.querySelector('.b-6').onclick = t6;
// ваше событие здесь!!!


// Task 7 ============================================
/*  Создайте input i-7 куда пользователь может вводить числа и строки. Создайте массив a7. Когда пользователь нажимает кнопку b-7 число должно добавляться в массив. Массив должен сохраняться в LS с ключем a7.*/

function t7() {
let inputElement = document.querySelector('.i-7');
let inputValue = inputElement.value;
inputValue = inputValue.trim();
    if (inputValue === '') {
        return;
    }
    let savedData = localStorage.getItem('a7');
    let arrayA7;
    if (savedData !== null) {
        arrayA7 = JSON.parse(savedData);
    } 
    else {
        arrayA7 = [];
    }
    arrayA7.push(inputValue);
    localStorage.setItem('a7', JSON.stringify(arrayA7));
    inputElement.value = '';
    let output = document.querySelector('.out-7');
    output.innerHTML = '';
    for (let i = 0; i < arrayA7.length; i++) {
        output.innerHTML += i + ' ' + arrayA7[i] + '<br>';
    }
}

document.querySelector('.b-7').onclick = t7;

// ваше событие здесь!!!

// Task 8 ============================================
/*   Создайте функцию t8 при запуске которой из a7 удаляется последний элемент. После чего массив сохраняется в LS с ключем a7. Использовать массив из предыдущего задания. */

function t8() {
    let data = localStorage.getItem('a7');
    if (data) {
        let arr = JSON.parse(data);
        arr.pop();
        localStorage.setItem('a7', JSON.stringify(arr));
        console.log('Последний элемент удален');
    }
}
document.querySelector('.b-8').onclick = t8;

// ваше событие здесь!!!


