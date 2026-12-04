
function multiplyValue(num: number, multiplier: number = 2): number {
  return num * multiplier;
}


function processInput(inputValue: string | number | boolean): string | number {
  if (typeof inputValue === "string") {
    const trimInputValue = inputValue.trim();
    return trimInputValue.toLowerCase();
  } else if (typeof inputValue === "number") {
    return inputValue * 10;
  } else {
    return inputValue ? "Active" : "Inactive";
  }
}


function formatCoordinate(
  coordinate: readonly [number, number, string],
): string {
  return `Location: ${coordinate[2]} (${coordinate[0]}, ${coordinate[1]})`;
}


function concatenateArrays<T>(...arrays: T[][]): T[] {
  const singleArray: T[] = [];
  arrays.forEach((array) => {
    array.forEach((i) => {
      singleArray.push(i);
    });
  });
  return singleArray;
}


interface Course {
  title: string;
  students: number;
  isPublished: boolean;
}
function getPopularCourses(
  courseArray: Course[],
  minStudents: number,
): Course[] {
  const popularCourses: Course[] = [];
  courseArray.forEach((course) => {
    if (course.isPublished && course.students >= minStudents) {
      popularCourses.push(course);
    }
  });
  return popularCourses;
}


function pluckValues<T, K extends keyof T>(itmes: T[], key: K): T[K][] {
  const result = itmes.map((items) => {
    return items[key];
  });
  return result;
}


class Employee {
  constructor(
    protected name: string,
    private baseSalary: number,
  ) {}
  getDetails():string {
    return `Employee: ${this.name}, Base Salary: ${this.baseSalary}`;
  }
}

class Manager extends Employee {
  constructor(
    name: string,
    baseSalary: number,
    private department: string,
  ) {
    super(name, baseSalary);
  }
  getRoleInfo():string {
    return `Manager of ${this.department}: ${this.name}`;
  }
}


async function validateAgeAsync(age: number): Promise<string> {
  return new Promise((resolve, reject) => {
    if (age >= 18) {
      setTimeout(() => {
        resolve("Access Granted");
      }, 1000);
    } else {
      reject(new Error("Access Denied: Must be 18 or older"));
    }
  });
}


