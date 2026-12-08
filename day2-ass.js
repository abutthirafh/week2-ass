function addVat(price) {
  // Assuming standard VAT is 7.5% (0.075) as is common in Nigeria
  const vat = price * 0.075; 
  return price + vat;
}

function costPerGb(price, gb) {
  return price / gb;
}

function airtimeLeft(balance, minutes, rate) {
  const costOfCall = minutes * rate;
  return balance - costOfCall;
}

// 2. Call each function twice and print in a sentence
console.log("--- Testing addVat ---");
console.log(`A price of ₦10,000 with VAT is ₦${addVat(10000).toFixed(2)}`);
console.log(`A price of ₦2,500 with VAT is ₦${addVat(2500).toFixed(2)}`);

console.log("\n--- Testing costPerGb ---");
console.log(`If a 10GB plan costs ₦5,000, the cost per GB is ₦${costPerGb(5000, 10)}`);
console.log(`If a 1.5GB plan costs ₦1,000, the cost per GB is ₦${costPerGb(1000, 1.5).toFixed(2)}`);

console.log("\n--- Testing airtimeLeft ---");
console.log(`With a ₦500 balance, talking for 20 mins at ₦10/min leaves ₦${airtimeLeft(500, 20, 10)}`);
console.log(`With a ₦1,000 balance, talking for 5 mins at ₦25/min leaves ₦${airtimeLeft(1000, 5, 25)}`);

// transfer.js

// 3. Write transferFee function
function transferFee(amount) {
  if (amount <= 5000) {
    return 10;
  } else if (amount <= 50000) {
    return 25;
  } else {
    return 50;
  }
}

// 4. Write totalDebit function
function totalDebit(amount) {
  const fee = transferFee(amount);
  return amount + fee;
}

// Testing the functions
console.log("--- Testing transfer.js ---");
console.log(`Transferring ₦2,000 costs a fee of ₦${transferFee(2000)}. Total debit: ₦${totalDebit(2000)}`);
console.log(`Transferring ₦20,000 costs a fee of ₦${transferFee(20000)}. Total debit: ₦${totalDebit(20000)}`);
console.log(`Transferring ₦100,000 costs a fee of ₦${transferFee(100000)}. Total debit: ₦${totalDebit(100000)}`);

// 5a. Rewrite transferFee as an arrow function
const transferFeeArrow = (amount) => {
  if (amount <= 5000) return 10;
  if (amount <= 50000) return 25;
  return 50;
};

// 5b. Write isRushHour function
// This example assumes standard rush hours are 7am-9am and 4pm-6pm (16:00-18:00)
function isRushHour(hour) {
  if ((hour >= 7 && hour < 9) || (hour >= 16 && hour < 18)) {
    return true;
  } else {
    return false;
  }
}

// Testing the early finisher tasks
console.log("\n--- Testing Early Finisher Tasks ---");
console.log(`Fee for ₦10,000 using arrow function: ₦${transferFeeArrow(10000)}`);
console.log(`Is 8 AM rush hour? ${isRushHour(8)}`);   // Should be true
console.log(`Is 2 PM rush hour? ${isRushHour(14)}`);  // Should be false
console.log(`Is 5 PM rush hour? ${isRushHour(17)}`);  // Should be trueThe 4 Required Functions