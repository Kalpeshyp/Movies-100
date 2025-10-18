const url = 'https://imdb-top-100-movies.p.rapidapi.com/';
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '342efaa80bmsh13dd1af6a20a3d1p142a29jsn6378041ec3d7',
		'x-rapidapi-host': 'imdb-top-100-movies.p.rapidapi.com'
	}
};

async function getMovies() {
  try {
    const response = await fetch(url, options);
    const result = await response.json();
    console.log(result);
    document.getElementById("movie-container").innerHTML = "";
    result.map((movie) => {
      const card = document.createElement("div");
      card.className = "card";
      const title = document.createElement("h2");
      title.innerText = movie.title;
      const image = document.createElement("img");
      image.src = movie.image;
      const desc = document.createElement("p");
      desc.innerText = movie.description;
      const year = document.createElement("h3");
      year.innerText = movie.year;
      const rating = document.createElement("h4");
      rating.innerText = movie.rating;
      card.appendChild(title);
      card.appendChild(image);
      card.appendChild(desc);
      card.appendChild(year);
      card.appendChild(rating);
      document.getElementById("movie-container").appendChild(card);
    });
  } catch (error) {
    console.error(error);
  }
}
