type Student = {
  id: number;
  name: string;
  age: number;
  grades: number[];
  hobby?: string;
};

const students: Student[] = [
  {
    id: 1,
    name: 'Emir',
    age: 29,
    grades: [90, 85, 88],
    hobby: 'football'
  },
  {
    id: 2,
    name: 'Iskander',
    age: 17,
    grades: [75, 80, 78],
    hobby: 'music'
  },
  {
    id: 3,
    name: 'Artur',
    age: 17,
    grades: [88, 92, 90],
    hobby: 'anime'
  },
  {
    id: 4,
    name: 'Matvey',
    age: 17,
    grades: [70, 65, 72],
    hobby: 'heartstone'
  },
  {
    id: 5,
    name: 'Alex',
    age: 20,
    grades: [95, 97, 93]
  }
];

const addStudent = (student: Student): void => {
  const isExist = students.some(s => s.id === student.id);

  if (isExist) {
    console.log(`Студент с id ${student.id} уже существует`);
    return;
  }

  students.push(student);
};

const findTopStudent = (studentsList: Student[]): Student => {
  let topStudent = studentsList[0];

  for (let student of studentsList) {
    if (student.grades.length > topStudent.grades.length) {
      topStudent = student;
    }
  }

  return topStudent;
};

const updateStudentHobby = (id: number, hobby: string): void => {
  const student = students.find(s => s.id === id);

  if (!student) {
    console.log(`Студент с id ${id} не найден`);
    return;
  }

  student.hobby = hobby;
};

addStudent({
  id: 6,
  name: 'Daniel',
  age: 21,
  grades: [85, 87, 90],
  hobby: 'basketball'
});

addStudent({
  id: 1,
  name: 'Duplicate',
  age: 30,
  grades: [50]
});

const topStudent = findTopStudent(students);
console.log('Топ студент:', topStudent);

updateStudentHobby(3, 'reading');
updateStudentHobby(10, 'swimming');

console.log('Все студенты:', students);
