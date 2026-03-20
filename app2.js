
class Contenido {
  constructor(titulo, genero, anio) {
    this.titulo = titulo;
    this.genero = genero;
    this.anio = anio;
    this.disponible = true;
  }

  ficha() {
    return `${this.titulo} (${this.anio}) — Género: ${this.genero}`;
  }

  retirar() {
    this.disponible = false;
    return `"${this.titulo}" ha sido retirado del catálogo.`;
  }

  estado() {
    return `"${this.titulo}" está ${this.disponible ? "disponible" : "retirado"}.`;
  }
}

class Pelicula extends Contenido {
  constructor(titulo, genero, anio, duracion) {
    super(titulo, genero, anio);
    this.duracion = duracion;
  }

  duracionFormateada() {
    const horas = Math.floor(this.duracion / 60);
    const minutos = this.duracion % 60;
    return `${horas}h ${minutos}min`;
  }

  ficha() {
    return `${super.ficha()} | Duración: ${this.duracionFormateada()}`;
  }
}

class Serie extends Contenido {
  constructor(titulo, genero, anio, temporadas) {
    super(titulo, genero, anio);
    this.temporadas = temporadas;
    this.episodiosPorTemporada = 0;
  }

  registrarEpisodios(cantidad) {
    this.episodiosPorTemporada = cantidad;
    return `${this.titulo} tiene ${cantidad} episodios por temporada.`;
  }

  totalEpisodios() {
    return this.temporadas * this.episodiosPorTemporada;
  }

  ficha() {
    return `${super.ficha()} | Temporadas: ${this.temporadas} | Episodios totales: ${this.totalEpisodios()}`;
  }
}


const p1 = new Pelicula("Inception", "Ciencia ficción", 2010, 148);
const p2 = new Pelicula("Coco", "Animación", 2017, 105);
const p3 = new Pelicula("Interstellar", "Ciencia ficción", 2014, 169);

const s1 = new Serie("Breaking Bad", "Drama", 2008, 5);
const s2 = new Serie("Stranger Things", "Terror", 2016, 4);
const s3 = new Serie("The Crown", "Historia", 2016, 6);

s1.registrarEpisodios(13);
s2.registrarEpisodios(9);
s3.registrarEpisodios(10);

const catalogo = [p1, p2, p3, s1, s2, s3];

for (let i = 0; i < catalogo.length; i++) {
  console.log(catalogo[i].ficha());
}

console.log(p1.retirar());
console.log(s2.retirar());
console.log(p1.estado());
console.log(s2.estado());

let disponibles = 0;
for (let i = 0; i < catalogo.length; i++) {
  if (catalogo[i].disponible) {
    disponibles++;
  }
}
console.log(`Contenidos disponibles: ${disponibles}`);