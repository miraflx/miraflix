window.onload = function(){
  loadMovies();
};

function loadMovies(){
  let container = document.getElementById("movieList");

  if(!container){
    alert("movieList ntibonetse!");
    return;
  }

  container.innerHTML = "";

  movies.forEach((m, index) => {
    container.innerHTML += `
      <div class="card" onclick="openMovie(${index})">
        <img src="${m.image}">
        <h3>${m.title}</h3>
      </div>
    `;
  });
}

function openMovie(index){
  localStorage.setItem("movie", JSON.stringify(movies[index]));
  window.location.href = "watch.html";
}

function searchMovie(){
  let value = document.getElementById("search").value.toLowerCase();
  let container = document.getElementById("movieList");

  container.innerHTML = "";

  movies
    .filter(m => m.title.toLowerCase().includes(value))
    .forEach((m, index) => {
      container.innerHTML += `
        <div class="card" onclick="openMovie(${index})">
          <img src="${m.image}">
          <h3>${m.title}</h3>
        </div>
      `;
    });
}