function doubleValues(arr) {
    return arr.map(num => num *2)
};

function onlyEvenValues(arr){
    return arr.filter(function(num){
        return num % 2 === 0;
    });
};


function showFirstAndLast(arr){
    return arr.map(function(str){
        return str.charAt(0) + str.charAt(str.length -1);
    });
};


function addKeyAndValue(arr,key,value){
    arr.forEach(function(obj){
        obj[key] = value;
    });
    return arr;
};


function vowelCount(str){
   const vowels = ['a', 'e', 'i', 'o', 'u'];
   const obj = {};
   str.split('').forEach(function(letter){
    if(obj[letter]){
        obj[letter]++;
    } else if(vowels.includes(letter)){
        obj[letter] = 1;
    }
});
return obj;
};


function doubleValuesWithMap(arr) {
    return arr.map(function(num){
        return num * 2;
    });
};


function valTimesIndex(arr){
    return arr.map(function(num, index){
        return num * index;
    }); 
};


function extractKey(arr, key){
    return arr.map(function(obj){
        return obj[key];
    });
};


function extractFullName(arr){
    return arr.map(function(obj){
      return obj.first + ' ' + obj.last;
    });
};


function filterByValue(arr, key) {
    return arr.filter(function(obj){
        return obj[key];
    });
};


function find(arr, searchValue) {
    return arr.find(function(num){
        return num === searchValue;
    });
};


function findInObj(arr, key, searchValue) {
    return arr.find(function(obj){
        return obj[key] === searchValue;
    });
};


function removeVowels(str) {
    const vowels = ['a', 'e', 'i', 'o', 'u'];
    return str.toLowerCase().split('').filter(function(letter){
        return !vowels.includes(letter);
    }).join('');
};
 

function doubleOddNumbers(arr) {
    return arr.filter(function(num){
        return num % 2 !== 0;
    }) .map(function(num){
       return num * 2; 
    });
};

module.exports = {
    doubleValues,
    onlyEvenValues,
    showFirstAndLast,
    addKeyAndValue,
    vowelCount,
    doubleValuesWithMap,
    valTimesIndex,
    extractFullName,
    filterByValue,
    find,
    findInObj,
    removeVowels,
    doubleOddNumbers,
    extractKey
};