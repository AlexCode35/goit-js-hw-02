function checkForSpam(message) { 

    //приводимо до одного регістру
    const normalMessage = message.toLowerCase();

    //перевіряємо чи є в рядку слова "spam" або "sale"
    const hasSpam = normalMessage.includes('spam'); 
    const hasSale = normalMessage.includes('sale');

    //повертаємо результат перевірки (або) 
    return hasSpam || hasSale;
}

console.log(checkForSpam("Latest technology news")); // false
console.log(checkForSpam("JavaScript weekly newsletter")); // false
console.log(checkForSpam("Get best sale offers now!")); // true
console.log(checkForSpam("Amazing SalE, only tonight!")); // true
console.log(checkForSpam("Trust me, this is not a spam message")); // true
console.log(checkForSpam("Get rid of sPaM emails. Our book in on sale!")); // true
console.log(checkForSpam("[SPAM] How to earn fast money?")); // true
