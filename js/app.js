// ================================
//        OSON MASALALAR (7 ta)
// ================================

// 1-masala
// Berilgan arrayga bitta qiymat qo‘shing.
// Foydalanish: push()

// function addToEndD(arr, value) {
//     arr.push(value);
//     return arr;
// };
// const arr =[1,2,3];
// const value =4;
// console.log(addToEndD(arr, value));


// 2-masala
// Arrayning oxirgi elementini olib tashlang.
// Foydalanish: pop()

// function removeLast(arr){
//     arr.pop()
//     return arr
// }
// const arr=[1,2,3]
// console.log(removeLast(arr))


// 3-masala
// Array boshiga yangi element qo‘shing.
// Foydalanish: unshift()

// function addToStart(arr, value) {
//     arr.unshift(value)
//     return arr
// }
// const arr = [1,2,3]
// const value=4;
// console.log(addToStart(arr,value))


// 4-masala
// Arrayning birinchi elementini olib tashlang.
// Foydalanish: shift()

// function removeFirst(arr){
//     arr.shift()
//     return arr
// }
// const arr = [1,2,3]
// console.log(removeFirst(arr));
 

// 5-masala
// Stringdagi bo‘sh joylarni olib tashlang.
// Foydalanish: trim()

// function cleanString(str) {
//     return str.trim();
// }
// const str = 'alooo        ';
// console.log(cleanString(str));


// 6-masala
// Berilgan string katta harflarga o‘tkazilsin.
// Foydalanish: toUpperCase()

// function shout(str) {
//     const result = str.toUpperCase(); 
//     return result;
// }
// const str = 'jumaboy';
// console.log(shout(str));


// 7-masala
// Massivda qiymat bor-yo‘qligini tekshiring.
// Foydalanish: includes()

// function hasValue(arr, value) {
//     const result = arr.includes(value);
//     return result
// }
// const arr ='jumaboy'
// const value='j'
// console.log(hasValue(arr,value));


// ================================
//     O‘RTACHA DARAJADAGI MASALALAR (7 ta)
// ================================

// 8-masala
// Berilgan so‘z "a" harfi bilan boshlanishini tekshiring.
// Foydalanish: startsWith()

// const startsWithE = function(str,value){
//     const result = str.startsWith(value);
//     return result
// };
// const str ='Jumaboy';
// const value ='u';
// console.log(startsWithE(str, value));


// 9-masala
// Berilgan array ichida "apple" borligini aniqlang.
// Foydalanish: includes()

// const containsAppleE = function(arr, value){
//     const result = arr.includes(value)
//     return result
// }
// const arr = ['olma', 'nok', 'pul'];
// const value ='pul'
// console.log(containsAppleE(arr, value));


// 10-masala
// Object ichidagi barcha kalitlarni arrayga aylantiring.
// Foydalanish: Object.keys()

// const getKeysE = function(obj){
//     const result= Object.keys(obj);
//     return result;
// };
// const user = { name: "Jumaboy", age: 21, city: "Farg`ona" };
// console.log(getKeysE(user));


// 11-masala
// Object ichidagi barcha qiymatlarni arrayga o‘tkazing.
// Foydalanish: Object.values()

// const getValues = function(obj){
//     const result = Object.values(obj);
//     return result;
// }
// const user = { name: "Jumaboy", age: 21, city: "Farg`ona" };
// console.log(getValues(user));


// 12-masala
// String ichidagi barcha bo‘sh joylarni olib tashlang.
// Foydalanish: replaceAll(" ", "")

// const removeSpaces =function(str){
//     const result= str.replaceAll(" ", "");
//     return result;
// }
// const str='andi jon l i k     ';
// console.log(removeSpaces(str));


// 13-masala
// Arrayning teskari ko‘rinishini qaytaring.
// Foydalanish: reverse()

// const reverseArray = function(arr){
//     const result = arr.reverse();
//     return result;
// }
// const arr =['olma', 'nok', 'behi' ];
// console.log(reverseArray(arr));


// 14-masala
// Object.entries orqali objectni key-value arrayga aylantiring.
// Foydalanish: Object.entries()

// const objectToEntries = function(obj) {
//     const result = Object.entries(obj);
//     return result;
// };

// const user = { name: "Jumaboy", age: 21, city: "Farg`ona" };
// console.log(objectToEntries(user));



// ================================
//         QIYIN MASALALAR (7 ta)
// ================================

// 15-masala
// Object ichida "admin" degan key bormi?
// Foydalanish: hasOwnProperty()

// const hasAdmin = function(obj,value){
//    const result = obj.hasOwnProperty(value)
//     return result
// }
// const user ={
//     admin:"Jumaboy",
//     nomer: 1234567,
//     emil: 'jumaboynematov280@gmail.com'
// };
// const value='admin';
// console.log(hasAdmin(user,value));


// 16-masala
// Stringning oxirgi 3 ta harfini ajrating.
// Foydalanish: slice()

// const lastThree =function(str){
//     const result =str.slice(-3);
//     return result;
// };

// const str='Jumaboy';
// console.log(lastThree(str));


// 18-masala
// Stringni ichidagi har bir bo‘shliqdan keyin vergul qo‘shing.
// Masalan: "salom dunyo" => "salom, dunyo"

// const  addComma =function(str){
//     const result= str.replace(" ",',')
//     return result
// };
// const str='Salom  Dunyo'

// console.log(addComma(str));


// 19-masala
// Massivda oxirgi bo‘lib qayerda "banana" turganini toping.
// Foydalanish: lastIndexOf()

// const lastBananaIndex = function(arr,value){
//     const result= arr.lastIndexOf(value);
//     return result;
// };

// const arr =['olma', 'nok','behi','anor','uzum']
// const value='behi'
// console.log(lastBananaIndex(arr,value));


// 20-masala
// Massivda 2-dan 5-gacha bo‘lgan elementlarni kesib oling.
// Foydalanish: slice()

// const sliceMiddle =function(arr){
//     const result= arr.slice(1,5);
//     return result   
// }
// const arr =['olma', 'nok','behi','anor','uzum','yong`oq','xurmo','shaftoli','o`rik'];
// console.log(sliceMiddle(arr));


// 21-masala
// String ichida "javascript" so‘zini "JS" bilan almashtiring.
// Foydalanish: replaceAll()

// const shortenJS = function(str) {
//     const result = str.replaceAll('JavaScript', 'JS');
//     return result;
// };

// const str = `JavaScript dunyodagi eng mashhur dasturlash tillaridan biridir. JavaScript yordamida veb-sahifalarga interaktivlik qo‘shish mumkin. JavaScript’da o‘zgaruvchilar let, const yoki var bilan e’lon qilinadi. JavaScript kodlari brauzerda ham, server tomonda ham ishlashi mumkin. JavaScript ko‘plab kutubxonalar va frameworklarga ega, masalan React, Vue va Angular.`;

// console.log(shortenJS(str));
