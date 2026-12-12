function formatMessage(message, maxLength) {
// порівнюємо
    if (message.length <= maxLength) {
// вертаєм рядок
        return message;
//в іншому віпидаку (тобто більше) обрізаєм рядок і додаєм три крапки після нього
    } else {
        const slicedMessage = message.slice(0, maxLength) + '...';
// вертаєм обрізаний рядок
        return slicedMessage;
    }
}
console.log(formatMessage("Curabitur ligula sapien", 16)); // "Curabitur ligula..."
console.log(formatMessage("Curabitur ligula sapien", 23)); // "Curabitur ligula sapien"
console.log(formatMessage("Vestibulum facilisis purus nec", 20)); // "Vestibulum facilisis..."
console.log(formatMessage("Vestibulum facilisis purus nec", 30)); // "Vestibulum facilisis purus nec"
console.log(formatMessage("Nunc sed turpis a felis in nunc fringilla", 15)); // "Nunc sed turpis..."
console.log(formatMessage("Nunc sed turpis a felis in nunc fringilla", 41)); // "Nunc sed turpis a felis in nunc fringilla"
