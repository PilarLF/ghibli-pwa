export interface FilmDTO {
  id: string;            // Identificador único de la película
  title: string;         // Título
  description: string;   // Sinopsis
  director: string;      // Director
  producer: string;      // Productor
  release_date: string;  // Año de estreno
  running_time: string;  // Duración en minutos
  rt_score: string;      // Puntuación en Rotten Tomatoes
  image?: string;        // Imagen opcional (simulada o real)
}
