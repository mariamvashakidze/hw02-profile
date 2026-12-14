// მოკლე პროფილის ბარათი: ინახავს ფაქტებს, ანახლებს ცვლადს და ბეჭდავს მონაცემებსა და ტიპებს
const fullName = "მარიამ ვაშაკიძე";
const city = "თბილისი";

let age = 19;
let attendedLectures = 4;
let isStudying = true;

// გავლილი ლექციების რაოდენობის განახლება
attendedLectures += 1;

console.log(`=== პროფილის ბარათი ===
სახელი: ${fullName}
ქალაქი: ${city}
ასაკი: ${age}
გავლილი ლექციები: ${attendedLectures}
სტუდენტის სტატუსი აქტიურია: ${isStudying}`);

console.log("--- ტიპები (typeof) ---");
console.log(typeof fullName);
console.log(typeof attendedLectures);
console.log(typeof isStudying);