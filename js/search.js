function searchMovies(q){return movies.filter(m=>[m.title,m.language,m.country,m.director,...m.genre,String(m.year)].join(' ').toLowerCase().includes(q.toLowerCase()))}
