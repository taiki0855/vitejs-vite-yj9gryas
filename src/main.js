/**
 * const ,let等の変数宣言
 */
var val1 = 'var変数';
console.log(val1);

// var変数は上書き可能
//val1 = 'var変数を上書き';
//console.log(val1);

// var変数は再宣言可能
var val1 = 'var変数を再宣言';
console.log(val1);

let val2 = 'let変数';
console.log(val2);

// let変数は上書き可能
val2 = 'let変数を上書き';
console.log(val2);

// let変数は再宣言不可
//let val2 = 'let変数を再宣言';

const val3 = 'const変数';
console.log(val3);

// var変数は上書き不可
//val3 = 'const変数を上書き';

//テンプレート文字列

//const name = '濱崎';
//const age = 31;

//従来の方法

// const message1 = '私の名前は' + name + 'です。年齢は' + age + 'です';
//console.log(message1);

//テンプレート文字列を用いた方法
// const message2 = `私の名前は${name}です。年齢は${age}です????`;
// console.log(message2);

//アロー関数

//従来の関数
// function func1(str){
//   return str;
// }
const func1 = function (str) {
  return str;
};

console.log(func1('func1です'));

//アロー関数
//const 変数名 = (引数) => {return 本文;};

const func2 = (str) => str;
//引数が1つの場合（）を省略可
//本文が単一式の場合{}とreturnを省略可
console.log(func2('func2です'));

const func3 = (int1, int2) => ({
  hoge: int1,
  huga: int2,
});
console.log(func3(1, 2));
//オブジェクト型の際はreturnは省略して({})で記述

//分割代入
// const myprofile = {
//   name: '濱崎',
//   age: 26,
// };
// 従来
// const message3 = `名前は${myprofile.name}です。年齢は${myprofile.age}です。!!`;
// console.log(message3);

// const { name, age } = myprofile;
// const message4 = `名前は${name}です。年齢は${age}です。!!`;
// console.log(message4);

//オブジェクトの省略記法
const name1 = '伊藤';
const age1 = 29;

// const myprofile1 = {
//   name1: name1,
//   age1: age1,
// };
//console.log(myprofile1);
//プロパティと変数が一緒の場合少量可能
const myprofile1 = {
  name1,
  age1,
};
console.log(myprofile1);

//スプレッド構文　．．．

//配列の展開
const arr1 = [1, 2];
// console.log(arr1);
// console.log(...arr1);

const sumfunc = (num1, num2) => console.log(num1 + num2);
sumfunc(arr1[0], arr1[1]);
sumfunc(...arr1); //スプレッド構文

//まとめる
const arr2 = [1, 2, 3, 4, 5];
const [num1, num2, ...arr3] = arr2;
console.log(num1);
console.log(num2);
console.log(arr3);

//配列のコピー、結合
const arr4 = [10, 20];
const arr5 = [30, 40];

const arr6 = [...arr4]; //コピー
console.log(arr6);

const arr7 = [...arr4, ...arr5];
console.log(arr7);

//以下のようなコピーはNG。参照元が上書きされてしまうため
//スプレッド構文は参照元に影響しない
const arr8 = arr4;
arr8[0] = 100;
console.log(arr4);

//mapやfilterを使った配列の処理
const namearr = ['田中', '佐藤', '鈴木'];
//map
//従来のFOR文
for (let index = 0; index < namearr.length; index++) {
  console.log(namearr[index]);
}

namearr.map((name, index) => {
  console.log(`${index + 1}番目は${name}です`);
});

const namearr2 = namearr.map((name) => {
  return name;
});
console.log(namearr2);

//filter
const numarr2 = [1, 2, 3, 4, 5];
const newnumarr = numarr2.filter((num) => {
  return num % 2 === 1;
});
console.log(newnumarr);

const newNameArr = namearr.map((name) => {
  if (name === '佐藤') {
    return name;
  } else {
    return `${name}さん`;
  }
});
console.log(newNameArr);

//三項演算子
//ある条件 ? 条件がTrueの時 : 条件がFalseの時
const val5 = 1 > 2 ? 'true' : 'false';
console.log(val5);

const num = '1300';
console.log(num.toLocaleString());

const formattedNum =
  typeof num === 'number' ? num.toLocaleString() : '数値を入力してください';
console.log(formattedNum);

//論理演算嗣　&&　||
//truthy falsy
//'ABC' 0 10 undefined null false NaN "" {} []

//以下でtruthy falsyを判断可能
const val = 0;
if (val) {
  console.log('valはtruthy');
} else {
  console.log('valはfalsy');
}

const flag1 = true;
const flag2 = true;

if (flag1 || flag2) {
  console.log('1か2Trueになります');
}
if (flag1 && flag2) {
  console.log('1か2Trueになります');
}

//　||　は左側がtruthyの時その時点で返却する
const num = null;
const fee = num || '金額未設定です';
console.log(fee);

// && は左側がfalsyの時その時点で返却する
const num2 = null;
const fee2 = num2 && '何か設定されました';
console.log(fee);
