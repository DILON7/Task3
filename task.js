const pinCode = ["1111", "5678", "1234", "9999"]
const myPin = "1234"

for (const pin of pinCode){
    if (pin === myPin){
        console.log("Пин-код найден!");
        break;
    }

    console.log(`${pin} Неверный пин...`)
    
};