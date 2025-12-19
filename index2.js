const files = ["cat.jpg", "dog.png", "doc.docx", "document.pdf", "virus.exe"];

for (const file of files){
    if (file === "cat.jpg"){
        console.log("Пропускаем данную картинку");
        continue;
    }

    if (file === "virus.exe"){
        console.log("Аларм! Вирус обнаружен!");
        break;
    }

    console.log("Файл проверен:" + file);
}

// files.push("music.mp3");

// for (const file of files){
//     console.log(file);
// }

// let fuel = 100; //Топливо

// while (fuel > 0){
//     console.log("Едем" + "Топлива осталось:", + fuel);
//     fuel -= 10;
// }

// console.log("Приехали");

// for (СТАРТ; ФИНИШ; ШАГ);

// for (let i = 0; i < files.length; i++){
//     console.log(files[i]);
// }