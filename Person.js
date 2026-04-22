class Person {
  constructor(name, gender) {
    this.name = name;
    this.gender = gender;
  }

  walk() {
    console.log(this.name + " is walking");
  }
}

module.exports = Person;