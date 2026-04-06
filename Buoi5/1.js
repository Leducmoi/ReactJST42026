//document.write("helloooo3")

//alert('abc')

console.log('abc');

//khai báo 
var n = 1;
let m;
var a = '1';

if (n === a) console.log('bằng nhau')
else console.log ('không bằng')


var p1 = {
    ten : 'áo',
    gia : 1700
};

console.log(p1)

// var p2 = p;
var p2 = {...p1};
p2.gia = 20000;

console.log(p1);
console.log(p2);


// mảng

var fruits = ['ổi','xoài','mận'];
console.log(fruits);
// thêm phần tử vào cuối mảng
fruits.push('cốc');
console.log(fruits);
//

//bắt đối tượng

var td = document.getElementsByTagName('h2');
console.log(td);
var td3 = document.getElementById('td3');
console.log(td3);

var abc = document.getElementsByClassName('td');
console.log(abc);


//

var dt1 = document.querySelector('.td')
console.log(dt1);


// sử lí sự kiện,giao diện
var button = document.querySelector('.nut')
button.classList.add('vien');
//button.classList.remove('nut')

button.classList.toggle('bogoc');
//button.classList.toggle('bogoc');



var khoi = document.querySelector('.khoi');
button.onclick = function(){
    // alert("test button")
    // console.log("testttttt");
    khoi.classList.toggle('dichuyen');
}
