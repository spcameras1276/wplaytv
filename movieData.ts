export interface Movie {
  id: string;
  title: string;
  category: string;
  rating: number;
  duration: string;
  year: number;
  synopsis: string;
  image: string;
  featured?: boolean;
  type: 'movie' | 'series';
}

export const movies: Movie[] = [
  // Featured
  {
    id: '1',
    title: 'Indústria',
    category: 'Drama/Thriller',
    rating: 8.5,
    duration: '1h 60min',
    year: 2026,
    synopsis: 'Acompanhe a vida de jovens profissionais em um banco de investimento de elite em Londres. Ambição, poder e segredos se entrelaçam em um mundo de alta pressão e altas apostas.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663642309435/agdVvaxk67WR73Bz473q2q/industria-poster-2jpPFiGdVLTwybYA62B4U4.webp',
    featured: true,
    type: 'series',
  },
  {
    id: '2',
    title: 'O Cavaleiro dos Sete Reinos',
    category: 'Fantasia/Drama',
    rating: 9.1,
    duration: '1h 50min',
    year: 2026,
    synopsis: 'Uma épica de fantasia que segue os destinos de heróis em um mundo de magia, política e guerra. Prepare-se para uma jornada de traição, lealdade e redenção.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663642309435/agdVvaxk67WR73Bz473q2q/cavaleiro-reinos-poster-QdqfDMLn9psxnW7s6bz9Ke.webp',
    featured: true,
    type: 'series',
  },
  {
    id: '3',
    title: 'Fallout',
    category: 'Ação/Ficção Científica',
    rating: 8.8,
    duration: '1h 45min',
    year: 2026,
    synopsis: 'Em um futuro pós-apocalíptico, sobreviventes exploram um mundo devastado pela guerra nuclear. Ação, mistério e descobertas aguardam em cada esquina.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663642309435/agdVvaxk67WR73Bz473q2q/fallout-poster-BnddGEaqpnpS7389FymTY9.webp',
    featured: true,
    type: 'series',
  },
  {
    id: '4',
    title: 'A Beleza - Lindos de Morrer',
    category: 'Thriller/Drama',
    rating: 8.3,
    duration: '1h 55min',
    year: 2026,
    synopsis: 'Um thriller psicológico que explora os limites da beleza e da obsessão. Quando a aparência perfeita tem um preço, quanto você está disposto a pagar?',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663642309435/agdVvaxk67WR73Bz473q2q/beleza-poster-kDCiN4kjA6ANArvcu8GFc7.webp',
    featured: true,
    type: 'series',
  },

  // Ação & Aventura
  {
    id: '5',
    title: 'Madison',
    category: 'Ação/Drama',
    rating: 8.2,
    duration: '1h 40min',
    year: 2026,
    synopsis: 'Uma história de ação e drama que segue um protagonista em busca de redenção. Perseguições, combates e reviravoltas emocionantes.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663642309435/agdVvaxk67WR73Bz473q2q/madison-poster-nDorg4VRSr69L3j6E57s4V.webp',
    type: 'series',
  },
  {
    id: '6',
    title: 'Rivalidade Ardente',
    category: 'Ação/Drama',
    rating: 7.9,
    duration: '1h 50min',
    year: 2026,
    synopsis: 'Dois rivais são forçados a trabalhar juntos em uma missão perigosa. Tensão, ação e um romance inesperado.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663642309435/agdVvaxk67WR73Bz473q2q/madison-poster-nDorg4VRSr69L3j6E57s4V.webp',
    type: 'series',
  },

  // Ficção Científica
  {
    id: '7',
    title: 'Blade Runner 2099',
    category: 'Ficção Científica/Noir',
    rating: 8.7,
    duration: '1h 55min',
    year: 2026,
    synopsis: 'Em uma Los Angeles futurista, um novo Blade Runner enfrenta replicantes e segredos que podem mudar o destino da humanidade.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663642309435/agdVvaxk67WR73Bz473q2q/blade-runner-poster-2WDVKcoxq8YDTCUBj9Wvo2.webp',
    type: 'series',
  },
  {
    id: '8',
    title: 'Star Trek: Academia da Frota Estelar',
    category: 'Ficção Científica/Aventura',
    rating: 8.4,
    duration: '1h 50min',
    year: 2026,
    synopsis: 'Acompanhe os primeiros anos de cadetes na Academia da Frota Estelar. Exploração, descoberta e os primeiros passos para as estrelas.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663642309435/agdVvaxk67WR73Bz473q2q/blade-runner-poster-2WDVKcoxq8YDTCUBj9Wvo2.webp',
    type: 'series',
  },
  {
    id: '9',
    title: 'Devoradores de Estrelas',
    category: 'Ficção Científica/Horror',
    rating: 8.1,
    duration: '1h 48min',
    year: 2026,
    synopsis: 'Uma nave espacial encontra uma entidade cósmica que devora tudo em seu caminho. Sobrevivência e horror no vácuo do espaço.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663642309435/agdVvaxk67WR73Bz473q2q/blade-runner-poster-2WDVKcoxq8YDTCUBj9Wvo2.webp',
    type: 'series',
  },

  // Drama
  {
    id: '10',
    title: 'De Belfast ao Paraíso',
    category: 'Drama',
    rating: 8.6,
    duration: '1h 52min',
    year: 2026,
    synopsis: 'Uma jornada emocional de redenção e esperança. Um homem deixa seu passado para trás em busca de um novo começo.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663642309435/agdVvaxk67WR73Bz473q2q/industria-poster-2jpPFiGdVLTwybYA62B4U4.webp',
    type: 'series',
  },
  {
    id: '11',
    title: 'Mulheres Imperfeitas',
    category: 'Drama/Comédia',
    rating: 8.0,
    duration: '1h 45min',
    year: 2026,
    synopsis: 'Histórias entrelaçadas de mulheres que desafiam expectativas e encontram força uma na outra.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663642309435/agdVvaxk67WR73Bz473q2q/industria-poster-2jpPFiGdVLTwybYA62B4U4.webp',
    type: 'series',
  },

  // Fantasia
  {
    id: '12',
    title: 'O Senhor das Moscas',
    category: 'Fantasia/Aventura',
    rating: 8.3,
    duration: '1h 50min',
    year: 2026,
    synopsis: 'Uma reinterpretação moderna de um clássico. Jovens em uma ilha enfrentam seus demônios internos e externos.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663642309435/agdVvaxk67WR73Bz473q2q/senhor-moscas-poster-VnjncD4TRSjaW8Wz8edzmB.webp',
    type: 'series',
  },
  {
    id: '13',
    title: 'Sonhos de Concreto',
    category: 'Fantasia/Drama',
    rating: 7.8,
    duration: '1h 48min',
    year: 2026,
    synopsis: 'Em uma cidade onde a magia é real, um jovem descobre poderes extraordinários e um destino que não escolheu.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663642309435/agdVvaxk67WR73Bz473q2q/cavaleiro-reinos-poster-QdqfDMLn9psxnW7s6bz9Ke.webp',
    type: 'series',
  },

  // Suspense
  {
    id: '14',
    title: '56 Dias',
    category: 'Suspense/Drama',
    rating: 8.5,
    duration: '1h 50min',
    year: 2026,
    synopsis: 'Um thriller intenso que acompanha 56 dias de tensão crescente. Segredos, mentiras e um desfecho chocante.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663642309435/agdVvaxk67WR73Bz473q2q/beleza-poster-kDCiN4kjA6ANArvcu8GFc7.webp',
    type: 'series',
  },
  {
    id: '15',
    title: 'O Gerente da Noite',
    category: 'Suspense/Drama',
    rating: 8.2,
    duration: '1h 55min',
    year: 2026,
    synopsis: 'Um gerente de hotel enfrenta mistérios perturbadores durante a noite. O que acontece quando o sol se põe?',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663642309435/agdVvaxk67WR73Bz473q2q/beleza-poster-kDCiN4kjA6ANArvcu8GFc7.webp',
    type: 'series',
  },
  {
    id: '16',
    title: 'Honra',
    category: 'Suspense/Drama',
    rating: 8.4,
    duration: '1h 52min',
    year: 2026,
    synopsis: 'Um crime brutal desencadeia uma investigação que expõe segredos familiares. Honra, justiça e verdade entram em conflito.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663642309435/agdVvaxk67WR73Bz473q2q/fallout-poster-BnddGEaqpnpS7389FymTY9.webp',
    type: 'series',
  },

  // Comédia
  {
    id: '17',
    title: 'Ted Lasso - Temporada 4',
    category: 'Comédia/Drama',
    rating: 8.9,
    duration: '1h 30min',
    year: 2026,
    synopsis: 'A história continua com mais humor, coração e esperança. Ted Lasso retorna com novas aventuras e desafios.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663642309435/agdVvaxk67WR73Bz473q2q/ted-lasso-poster-f3FPyMurs8typFFsWr8VGB.webp',
    type: 'series',
  },
  {
    id: '18',
    title: 'Dele & Dela',
    category: 'Comédia/Drama',
    rating: 7.7,
    duration: '1h 40min',
    year: 2026,
    synopsis: 'Uma comédia romântica que explora relacionamentos modernos com humor e sensibilidade.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663642309435/agdVvaxk67WR73Bz473q2q/ted-lasso-poster-f3FPyMurs8typFFsWr8VGB.webp',
    type: 'series',
  },
];

export const categories = [
  { id: 'action', name: 'Ação & Aventura', icon: '🎬' },
  { id: 'scifi', name: 'Ficção Científica', icon: '🚀' },
  { id: 'drama', name: 'Drama', icon: '💔' },
  { id: 'fantasy', name: 'Fantasia', icon: '✨' },
  { id: 'suspense', name: 'Suspense', icon: '😨' },
  { id: 'comedy', name: 'Comédia', icon: '😂' },
];

export const getMoviesByCategory = (categoryName: string): Movie[] => {
  return movies.filter((movie) =>
    movie.category.toLowerCase().includes(categoryName.toLowerCase())
  );
};

export const getFeaturedMovies = (): Movie[] => {
  return movies.filter((movie) => movie.featured);
};
