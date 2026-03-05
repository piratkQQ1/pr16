
// Задача 1

class Figure {
  getArea() {
    return 0;
  }
}

class Circle extends Figure {
  constructor(radius) {
    super();
    this.radius = radius;
  }

  getArea() {
    return Math.PI * this.radius ** 2;
  }
}

console.log('=== Задача 1 ===');
const circle = new Circle(5);
console.log('Площадь круга:', circle.getArea().toFixed(2));


// Задача 2

class Transport {
  constructor(brand, year) {
    this.brand = brand;
    this.year = year;
  }
}

class Car extends Transport {
  constructor(brand, year, doors) {
    super(brand, year);
    this.doors = doors;
  }
}

class Bike extends Transport {
  constructor(brand, year, type) {
    super(brand, year);
    this.type = type;
  }
}

console.log('\n=== Задача 2 ===');
const car = new Car('Toyota', 2020, 4);
const bike = new Bike('Giant', 2021, 'горный');
console.log('Машина:', car);
console.log('Велосипед:', bike);


// Задача 3

class Employee {
  calculateSalary() {
    return 0;
  }
}

class Manager extends Employee {
  constructor(baseSalary, bonus) {
    super();
    this.baseSalary = baseSalary;
    this.bonus = bonus;
  }

  calculateSalary() {
    return this.baseSalary + this.bonus;
  }
}

class Developer extends Employee {
  constructor(hourlyRate, hoursWorked) {
    super();
    this.hourlyRate = hourlyRate;
    this.hoursWorked = hoursWorked;
  }

  calculateSalary() {
    return this.hourlyRate * this.hoursWorked;
  }
}

console.log('\n=== Задача 3 ===');
const manager = new Manager(50000, 10000);
const developer = new Developer(1000, 160);
console.log('Зарплата менеджера:', manager.calculateSalary());
console.log('Зарплата разработчика:', developer.calculateSalary());


// Задача 4

class Animal {
  sound() {
    console.log('Животное издаёт звук');
  }
}

class Cat extends Animal {
  sound() {
    console.log('Мяу-мяу');
  }
}

class Dog extends Animal {
  sound() {
    console.log('Гав-гав');
  }
}

class Cow extends Animal {
  sound() {
    console.log('Му-у-у');
  }
}

console.log('\n=== Задача 4 ===');
const cat = new Cat();
const dog = new Dog();
const cow = new Cow();
cat.sound();
dog.sound();
cow.sound();


// Задача 5

class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }

  getArea() {
    return this.width * this.height;
  }

  getPerimeter() {
    return 2 * (this.width + this.height);
  }
}

class Square extends Rectangle {
  constructor(side) {
    super(side, side);
  }
}

console.log('\n=== Задача 5 ===');
const rect = new Rectangle(4, 5);
const square = new Square(4);
console.log('Площадь прямоугольника:', rect.getArea());
console.log('Периметр квадрата:', square.getPerimeter());


// Задача 6

class Book {
  constructor(title, author, pages) {
    this.title = title;
    this.author = author;
    this.pages = pages;
  }
}

class Fiction extends Book {
  constructor(title, author, pages, genre) {
    super(title, author, pages);
    this.genre = genre;
  }
}

class NonFiction extends Book {
  constructor(title, author, pages, topic) {
    super(title, author, pages);
    this.topic = topic;
  }
}

console.log('\n=== Задача 6 ===');
const fiction = new Fiction('1984', 'Оруэлл', 328, 'антиутопия');
const nonFiction = new NonFiction('Краткая история времени', 'Хокинг', 256, 'физика');
console.log(fiction);
console.log(nonFiction);


// Задача 7

class Product {
  constructor(price) {
    this.price = price;
  }

  getPrice() {
    return this.price;
  }
}

class DiscountedProduct extends Product {
  constructor(price, discountPercent) {
    super(price);
    this.discountPercent = discountPercent;
  }

  getPrice() {
    return this.price * (1 - this.discountPercent / 100);
  }
}

class PremiumProduct extends Product {
  constructor(price, premiumFactor) {
    super(price);
    this.premiumFactor = premiumFactor;
  }

  getPrice() {
    return this.price * this.premiumFactor;
  }
}

console.log('\n=== Задача 7 ===');
const product = new Product(1000);
const discounted = new DiscountedProduct(1000, 20);
const premium = new PremiumProduct(1000, 1.5);
console.log('Обычный товар:', product.getPrice());
console.log('Со скидкой:', discounted.getPrice());
console.log('Премиум:', premium.getPrice());


// Задача 8

class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    console.log(`Привет, меня зовут ${this.name}`);
  }
}

class Student extends Person {
  constructor(name, age, course) {
    super(name, age);
    this.course = course;
  }

  greet() {
    console.log(`Привет, я студент ${this.name}, учусь на ${this.course} курсе`);
  }

  study() {
    console.log(`${this.name} учится`);
  }
}

class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  greet() {
    console.log(`Здравствуйте, я учитель ${this.name}, веду предмет ${this.subject}`);
  }

  teach() {
    console.log(`${this.name} объясняет материал`);
  }
}

console.log('\n=== Задача 8 ===');
const student = new Student('Иван', 20, 3);
const teacher = new Teacher('Мария Ивановна', 45, 'математика');
student.greet();
teacher.greet();
student.study();
teacher.teach();


// Задача 9

class AnimalBase {
  constructor(name) {
    this.name = name;
  }

  makeSound() {
    console.log('Животное шумит');
  }
}

class Mammal extends AnimalBase {
  constructor(name) {
    super(name);
  }

  makeSound() {
    console.log('Млекопитающее издаёт звук');
  }

  giveBirth() {
    console.log(`${this.name} родил детёныша`);
  }
}

class DogBreed extends Mammal {
  constructor(name, breed) {
    super(name);
    this.breed = breed;
  }

  makeSound() {
    console.log('Гав! Гав!');
  }

  fetch() {
    console.log(`${this.name} приносит палку`);
  }
}

console.log('\n=== Задача 9 ===');
const rex = new DogBreed('Рекс', 'овчарка');
rex.makeSound();
rex.giveBirth();
rex.fetch();


// Задача 10

class Shape {
  getArea() {
    throw new Error('Метод getArea() должен быть переопределён');
  }
}

class Triangle extends Shape {
  constructor(base, height) {
    super();
    this.base = base;
    this.height = height;
  }

  getArea() {
    return (this.base * this.height) / 2;
  }
}

class RectangleShape extends Shape {
  constructor(width, height) {
    super();
    this.width = width;
    this.height = height;
  }

  getArea() {
    return this.width * this.height;
  }
}

console.log('\n=== Задача 10 ===');
const triangle = new Triangle(5, 10);
const rectangleShape = new RectangleShape(4, 6);
console.log('Площадь треугольника:', triangle.getArea());
console.log('Площадь прямоугольника:', rectangleShape.getArea());

console.log('\n=== Проверка instanceof ===');
console.log(rex instanceof DogBreed);
console.log(rex instanceof Mammal);
console.log(rex instanceof AnimalBase);