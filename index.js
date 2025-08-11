
// 1.
const people = [
  { name: "Asha", age: 28, gender: "female" },
  { name: "Rafi", age: 32, gender: "male" },
  { name: "Maya", age: 22, gender: "female" },
  { name: "Rana", age: 26, gender: "male" },
];
const filterFemalesAndMapNames = (peoples) => {
  const female = peoples.filter((people) => people.gender === "female");
  return female.map((people) => people.name);
};

// 2.
const books = [
  { title: "Clean Code", author: "Robert C. Martin", year: 2008 },
  { title: "You Don't Know JS", author: "Kyle Simpson", year: 2015 },
  { title: "Eloquent JavaScript", author: "Marijn Haverbeke", year: 2018 },
];
const getBookTitle = (books) => {
  const bookTitle = books.map(({ title }) => title);
  return bookTitle;
};
//  3
const square = (x) => x * x;
const double = (x) => x * 2;
const addFive = (x) => x + 5;

const FComposition = (x) => {
  let result = square(x);
  result = double(result);
  result = addFive(result);
  return result;
};

// 4
const cars = [
  { make: "Toyota", model: "Corolla", year: 2015 },
  { make: "Honda", model: "Civic", year: 2012 },
  { make: "Ford", model: "Focus", year: 2018 },
];
const sortCarsByYear = (cars) => cars.sort((a, b) => a.year - b.year);
// 5
const findArryAndModify = [
  { name: "Sara", age: 25 },
  { name: "Tom", age: 30 },
];
const findAndModify = (name, age) => {
  const persons = findAndModify.find((person) => person.name === name);
  if (persons) {
    persons.age = age;
  }
  return findAndModify;
};

// 6.
const numbers = [1, 2, 3, 4, 5, 6];
const someOfEvenNumbers = numbers.reduce((acc, curr) => {
  if (curr % 2 === 0) {
    return acc + curr;
  }
  return acc;
}, 0);

// 7.
const isLeapYear = (year) => {
  if (year % 400 === 0) {
    return `${year} is a leap year`;
  } else if (year % 100 === 0) {
    return `${year} is a leap year`;
  } else if (year % 4 === 0) {
    return `${year} is a leap year`;
  } else {
    return `${year} is not a leap year`;
  }
};
// 8.
const nums = [1, 2, 2, 3, 4, 4, 5];
let uniqueNums = [];
for (num of nums) {
  if (!uniqueNums.includes(num)) {
    uniqueNums.push(num);
  }
}

// 9.
const arr = [5, 3, 9, 1, 12, 7];
let max = arr[0];

for (num of arr) {
  if (num > max) {
    max = num;
  }
}
// 10.
const students = [
  { name: "A", grades: [70, 80, 90] },
  { name: "B", grades: [90, 90, 90] },
  { name: "C", grades: [60, 70, 80] },
];

function sortByAverageGrade(students) {
  return students
    .map(student => {
      const total = student.grades.reduce((sum, grade) => sum + grade, 0);
      const average = total / student.grades.length;
      return { ...student, average };
    })
    .sort((a, b) => b.average - a.average);
}

console.log(sortByAverageGrade(students));