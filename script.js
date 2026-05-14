const input = document.getElementById("searchInput");
const movieList = document.getElementById("movieList");
const message = document.getElementById("message");

async function searchMovie() {
  console.log("Movie Finder");
  let movieName = input.value;

  if (movieName == "") {
    message.innerText = "Sila masukkan nama filem dahulu.";
    movieList.innerHTML = "";
    return;
  }

  message.innerText = "Loading...";
  movieList.innerHTML = "";

  let url = "https://api.tvmaze.com/search/shows?q=" + movieName;

  let response = await fetch(url);
  let data = await response.json();

  if (data.length == 0) {
    message.innerText = "Movie not found";
    return;
  }

  message.innerText = "Dijumpai " + data.length + " hasil untuk '" + movieName + "'";

  for (let i = 0; i < data.length; i++) {
    let show = data[i].show;

    let image = "https://via.placeholder.com/300x420?text=No+Image";

    if (show.image != null) {
      image = show.image.medium;
    }

    let year = "Tiada Tahun";

    if (show.premiered != null) {
      year = show.premiered.substring(0, 4);
    }

    movieList.innerHTML += `
      <div class="card">
        <img src="${image}">
        <div class="card-content">
          <h3>${show.name}</h3>
          <p>${show.type}</p>
          <span class="year">${year}</span>
        </div>
      </div>
    `;
  }
}

function quickSearch(name) {
  input.value = name;
  searchMovie();
}