function calculateTotal(price, discountPercent) {
    const discountAmount = price * (discountPercent / 100);
    const finalPrice = price - discountAmount;
    return finalPrice;
}

const result1 = calculateTotal(1000, 10); 
const result2 = calculateTotal(500, 50); 
const result3 = calculateTotal(2500, 25); 

console.log("Товар 1:", result1, "руб.");
console.log("Товар 2:", result2, "руб.");
console.log("Товар 3:", result3, "руб.");
