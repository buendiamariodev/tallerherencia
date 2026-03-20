class Empleado {
  constructor(nombre, cargo, salario) {
    this.nombre = nombre;
    this.cargo = cargo;
    this.salario = salario;
    this.activo = true;
  }

  presentarse() {
    return `Hola, soy ${this.nombre} y trabajo como ${this.cargo}.`;
  }

  calcularSalarioAnual() {
    return this.salario * 12;
  }

  desactivar() {
    this.activo = false;
    return `${this.nombre} ha sido desactivado.`;
  }

  info() {
    return `Nombre: ${this.nombre} | Cargo: ${this.cargo} | Salario: $${this.salario} | Activo: ${this.activo}`;
  }
}

const emp1 = new Empleado("Laura", "Diseñadora", 3000000);
const emp2 = new Empleado("Carlos", "Backend Dev", 4500000);
const emp3 = new Empleado("Sofía", "QA", 3200000);

console.log(emp1.presentarse());
console.log(emp2.calcularSalarioAnual());
console.log(emp3.info());

console.log(emp1.desactivar());
console.log(emp1.info()); // activo: false