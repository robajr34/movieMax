const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const loadingSpinner = document.getElementById('loadingSpinner');
const searchResult = document.getElementById('searchResult');
const movieDetails = document.getElementById('movieDetails');
const errorMessageDisplay = document.getElementById('errorMessageDisplay');
const copyrightText = document.getElementById('copyRight');




 async function fetchMovies(query){
   copyrightText.style.display = 'none';
   loadingSpinner.style.display = 'flex';
   errorMessageDisplay.style.display = 'none';
   searchResult.style.display = 'none';
   const apikey = `469b2cb5`;
   const baseUrl = `https://www.omdbapi.com/?s=${query}&apikey=${apikey}`;
   try{
      const response =await fetch(baseUrl);
      const data = await response.json();
      if(data.Search){
         displayMovies(data.Search);
      }
      else{
         throw new Error('Movie not Found');
      }
   }
   catch(error){
      errorMessageDisplay.innerHTML= `
         <p class="errorMessage">Movie not Found</p>
      `;
      errorMessageDisplay.style.display = 'flex';
   }
   loadingSpinner.style.display = 'none';
   searchResult.style.display = 'grid';
}
searchBtn.addEventListener('click', function(){
   if(searchInput.value){
      let query = searchInput.value.trim();
      fetchMovies(query);
   }
});
searchInput.addEventListener('keypress', function(e){
   if(e.key === 'Enter'){
      if(searchInput.value){
      let query = searchInput.value.trim();
      fetchMovies(query);
   }
   }
});

function displayMovies(movies){
   foundItem.innerHTML= `${movies.length} movies found`;
   foundItem.style.display = 'block';
   searchResult.innerHTML = '';
   movies.forEach(movie => {
      let cards = document.createElement('div');
      cards.className = 'cards';

      cards.innerHTML = `
         <div class="twoColumns">
                  <img src="${movie.Poster !== "N/A" ? movie.Poster : "placeholder.jpg"}" alt="" class="movieImg1">

               <div class="rightSide">
                  <div class="rows">
                  <h3>Title:</h3> <Span>${movie.Title}</Span>
                  </div>
                  <div class="rows">
                     <h3>Year:</h3> <Span>${movie.Year}</Span>
                  </div>
                  <div class="rows">
                     <h3>Type:</h3> <Span>${movie.Type}</Span>
                  </div>
               </div>   
            </div>
      `;
      cards.addEventListener('click', ()=>{
         fetchMovieDetail(movie.imdbID);
      })
      searchResult.appendChild(cards);
   });
}
async function fetchMovieDetail(id) {
   loadingSpinner.style.display = 'flex';
   searchResult.style.display = 'none';
   foundItem.style.display = 'none';
   const apikey = `469b2cb5`;
   const baseUrl = `https://www.omdbapi.com/?i=${id}&apikey=${apikey}`;
   try{
      const response =await fetch(baseUrl);
      const movie = await response.json();
      console.log(movie);
      if(movie.Response === 'True'){
         getMovieDetail(movie);
      }
      else{
         throw new Error('Movie not Found');
      }
   }
   catch(error){
      console.log(error);
      
   }
   loadingSpinner.style.display = 'none';
}
function getMovieDetail(movie){
   searchResult.style.display = 'none';
   movieDetails.style.display = 'flex';
   movieDetails.innerHTML = '';
   console.log(movie)

   const cardDetail = document.createElement('div');
   cardDetail.className = 'cardDetail';
   cardDetail.innerHTML = `
      <div class="twoColumns">
      <div class="leftSide">
        <img src="${movie.Poster !== "N/A" ? movie.Poster : "placeholder.jpg"}" alt="${movie.Title}" class="movieImg2">
      </div>
      <div class="rightSide">
        <div class="rows"><h3>Title:</h3><span>${movie.Title}</span></div>
        <div class="rows"><h3>Year:</h3><span>${movie.Year}</span></div>
        <div class="rows"><h3>Released:</h3><span>${movie.Released}</span></div>
        <div class="rows"><h3>Runtime:</h3><span>${movie.Runtime}</span></div>
        <div class="rows"><h3>Genre:</h3><span>${movie.Genre}</span></div>
        <div class="rows"><h3>Director:</h3><span>${movie.Director}</span></div>
        <div class="rows"><h3>Actors:</h3><span>${movie.Actors}</span></div>
        <div class="rows"><h3>Country:</h3><span>${movie.Country}</span></div>
        <div class="rows"><h3>Language:</h3><span>${movie.Language}</span></div>
        <div class="rows"><h3>Plot:</h3><span>${movie.Plot}</span></div>
      </div>
    </div>
    <button class="x" onclick = "goBack()">&times;</button>
   `;
   movieDetails.appendChild(cardDetail);
}

function goBack(){
   searchResult.style.display = 'grid';
   movieDetails.style.display = 'none';
}