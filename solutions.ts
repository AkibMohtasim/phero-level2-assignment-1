// Problem 1


const filterEvenNumbers = (nums: number[]): number[] => {
  const evenNumbers: number[] = [];
  for (let i: number = 0; i < nums.length; i++) {
    if (nums[i] % 2 === 0) {
      evenNumbers.push(nums[i]);
    }
  }
  return evenNumbers;
}




// Problem 2
const reverseString = (str: string): string => {
  const strArray: string[] = [];
  for (let i = str.length - 1; i >= 0; i--) {
    strArray.push(str[i]);
  };

  return strArray.join('');
};






// Problem 3
type StringOrNumber = string | number;

const checktype = (param: StringOrNumber): string => {
  if (typeof param === "string") return "String";
  if (typeof param === "number") return "Number";
  return "n/a";
}



// Problem 4
const getProperty = <T extends object, Y extends keyof T>(obj: T, key: Y) => {
  if (key in obj) {
    return obj[key];
  }
  return undefined;
};




// Problem 5
interface Book {
  title: string,
  author: string,
  publishedYear: number
};

interface ReadBook extends Book { isRead: boolean };

const toggleReadStatus = (book: Book): ReadBook => {
  const bookRead: ReadBook = {
    ...book,
    isRead: true
  };

  return bookRead;
};

// console.log(toggleReadStatus({ title: "TypeScript Guide", author: "Jane Doe", publishedYear: 2024 }));


// Problem 6
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}


class Student extends Person {
  grade: string;
  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
};



const getIntersection = (arr1: number[], arr2: number[]): number[] => {
  const intersectingNumbers: number[] = [];
  let i = 0;
  while (i < arr1.length) {
    let j = 0;
    while (j < arr2.length) {
      if (arr1[i] === arr2[j]) {
        intersectingNumbers.push(arr1[i]);
        break;
      }
      j++;
    }
    i++;
  }

  return intersectingNumbers;
};

