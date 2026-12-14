// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;

console.log(`გადასახდელი თანხა: ${bill}₾
4 მეგოგბრის მთეწლი წილის გადახდის შემდეგ გადასახდეილ დარჩება: ${leftover}₾`);

//% გამოიყენე ნაშთის საპოვნელად, მერე თითოეული მეგობრის მთელი წილი დაითვალე
//ნაშთი თქვენს კოდშ ნაპოვნია უკვე
//თითოეული მეგობრის მთელი წილი დაითვალე
const billByFriend = bill / friends;
console.log(`გადასახდელი თანხა თითო მეგობარზე: ${billByFriend}₾`);


//%-ით შეამოწმე, მეგობრების რაოდენობა ლუწია თუ კენტი.
const friendsQuantity = friends % 2;
const isLuwi = friendsQuantity === 0;
console.log(`მეგობრების რაოდენობა ლუწია? ${isLuwi}`);


//გააკეთე ერთი შემოწმება, რომელიც ორ პირობას &&-ით ან ||-ით აერთებს, მაგალითად: საფულეში საკმარისი თანხაა და ანგარიში 0-ზე მეტია.

const canBePayed = wallet >= bill && bill > 0;
console.log(`ანგარიშის გადახდა შესაძლებელია? ${canBePayed}`);

// Number("ten") დაბეჭდავს NaN-ს
console.log(Number("ten"));