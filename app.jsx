// App.js

import React, { useState } from 'react';
import './App.css';

// Base class: Person
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  displayInfo() {
    return `Name: ${this.name}, Age: ${this.age}`;
  }
}

// Subclass: Student
class Student extends Person {
  constructor(name, age, course) {
    super(name, age);
    this.course = course;
  }

  displayInfo() {
    return `${super.displayInfo()}, Course: ${this.course}`;
  }
}

// Subclass: Teacher
class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  displayInfo() {
    return `${super.displayInfo()}, Subject: ${this.subject}`;
  }
}

// React Component
function App() {
  const [student] = useState(new Student('Alice', 20, 'Computer Science'));
  const [teacher] = useState(new Teacher('Mr. Smith', 45, 'Mathematics'));

  return (
    <div className="App" style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Person Class Hierarchy in React</h1>

      <div style={{ marginBottom: '20px' }}>
        <h2>Student Info</h2>
        <p>{student.displayInfo()}</p>
      </div>

      <div>
        <h2>Teacher Info</h2>
        <p>{teacher.displayInfo()}</p>
      </div>
    </div>
  );
}

export default App;
