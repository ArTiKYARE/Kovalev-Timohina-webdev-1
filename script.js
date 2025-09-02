const display = document.getElementById('display');
const buttons = document.querySelectorAll('.button');

let currentExpression = '';

function handleButton(event) {
    const value = event.target.textContent;

    // Если нажата кнопка равно
    if (value === '=') {
        // Заменяем символы на корректные для eval
        const cleanedExpression = currentExpression.replace('×', '*').replace('÷', '/');
        
        // Вычисляем результат
        const result = eval(cleanedExpression);
        display.textContent = result; // Показываем результат
    } else if (value === 'AC') {
        currentExpression = '';
        display.textContent = '0';
    } else {
        const lastChar = currentExpression[currentExpression.length - 1];
        const operators = ['+', '-', '×', '÷'];

        // Проверяем на двух подряд операторов
        if (operators.includes(value) && (currentExpression === '' || operators.includes(lastChar))) {
            return; // Не добавляем оператор
        }

        // Добавляем символы к выражению
        currentExpression += value;
        display.textContent = currentExpression; // Обновляем экран
    }
}

// Добавляем обработчики событий для всех кнопок
buttons.forEach(button => {
    button.addEventListener('click', handleButton);
});
