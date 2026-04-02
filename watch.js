let movie = JSON.parse(localStorage.getItem("movie"));

// shyiraho main video
document.getElementById("video").src = movie.video;
document.getElementById("title").innerText = movie.title;

// download
function download(){
  window.open(movie.download);
}

// more films
let more = document.getElementById("more");

if(!more){
  console.log("Sidebar ntabwo ibonetse");
}else{
  more.innerHTML = "<h3>More Films</h3>";

  movies.forEach((m, i) => {
    more.innerHTML += `
      <div onclick="openMovie(${i})" style="display:flex;cursor:pointer;margin:10px;">
        <img src="${m.image}" width="80">
        <p style="margin-left:10px;">${m.title}</p>
      </div>
    `;
  });
}

// open other movie
function openMovie(i){
  localStorage.setItem("movie", JSON.stringify(movies[i]));
  location.reload();
}