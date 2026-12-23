// Завдання 4. Геометричні фігури
class Shape {
  getArea() {
    throw new Error('Метод getArea() реалізується в дочірньому класі');
  }
}

class Rectangle extends Shape {
  constructor(width, height) {
    super();
    this.name = 'Прямокутник';
    this.width = width;
    this.height = height;
  }

  getArea() {
    return this.width * this.height;
  }
}

class Circle extends Shape {
  constructor(radius) {
    super();
    this.name = 'Коло';
    this.radius = radius;
  }

  getArea() {
    return Math.PI * this.radius ** 2;
  }
}

class Triangle extends Shape {
  constructor(base, height) {
    super();
    this.name = 'Трикутник';
    this.base = base;
    this.height = height;
  }

  getArea() {
    return this.base * this.height / 2;
  }
}

if (require.main === module) {
  console.log('=== Завдання 4. Геометричні фігури ===');
  const shapes = [
    new Rectangle(5, 4),
    new Circle(3),
    new Triangle(6, 4)
  ];
  for (const shape of shapes) {
    console.log(`${shape.name}: площа ${shape.getArea().toFixed(2)}`);
  }
}

module.exports = { Shape, Rectangle, Circle, Triangle };
