let Pin = 1234
let enteredPin = 1234
let choice = 3
let balance = 10000
let amount = 5000
let deposit = 4000
let newpin = 6789
let cnewpin = 6789

console.log("Welcome to CANARA BANK ATM")

// PIN CHECK
if (Pin === enteredPin) {
    console.log("Login Successful")

    switch (choice) {

        // WITHDRAW
        case 1:
            console.log("Withdraw Selected")

            if (amount <= 0) {
                console.log("Enter a valid amount")
            }
            else if (amount > balance) {
                console.log("Insufficient Balance")
            }
            else if (amount % 10 !== 0) {
                console.log("Enter amount in multiples of 10")
            }
            // amount = 5000;
            // 5000 % 10 == 0 ->True ,(5000 % 10 !== 0)->False
            else {
                balance -= amount
                console.log("Withdraw Successful")
                console.log("Remaining Balance:"+ balance)
            }
            break

        // DEPOSIT
        case 2:
            console.log("Deposit Selected")
            balance += deposit
            console.log("Amount Deposited:"+deposit)
            console.log("Total Balance :"+balance)
            break

        // PIN CHANGE
        case 3:
            console.log("Pin Change Selected")

            if (newpin === cnewpin) {
                Pin = newpin
                console.log("New Pin Updated Successfully")
            } else {
                console.log("Pin Mismatch")
            }
            break

        default:
            console.log("Invalid Choice")
            break
    }

} else {
    console.log("Invalid PIN")
}
