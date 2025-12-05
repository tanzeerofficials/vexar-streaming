function displayLoading() {
  const loader = document.getElementById("loading");
  const videoContainer = document.getElementById("video-container");
  loader.classList.remove("hidden");
  videoContainer.classList.add("hidden");
}
function hideLoading() {
  const loader = document.getElementById("loading");
  const videoContainer = document.getElementById("video-container");
  loader.classList.add("hidden");
  videoContainer.classList.remove('hidden');
}

async function loadCategories() {
  const response = await fetch(
    "https://openapi.programming-hero.com/api/phero-tube/categories"
  );
  const data = await response.json();
  displayCategories(data);
}
//handling seach function
document.getElementById("searchInput").addEventListener("keyup", (event) => {
  const inputText = event.target.value;
  videoLoader(inputText);
});
loadCategories();
function displayCategories(data) {
  const categories = data.categories;
  const categoryContainer = document.getElementById("categories-container");
  const home = document.getElementById("home");
  categories.forEach((category) => {
    const btn = document.createElement("button");
    btn.className = "btn btn-soft btn-primary categoryBtn";
    btn.id = category.category_id;
    btn.textContent = category.category;
    categoryContainer.appendChild(btn);

    btn.addEventListener("click", (event) => {
      loadVideoBYCategory(category.category_id);
    });

    //handeling home btn reload
    home.addEventListener("click", () => {
      handleToggle();
      videoLoader();
      home.classList.remove("btn-soft");
    });
  });
}

async function videoLoader(inputText = "") {
  displayLoading();
  const data = await fetch(
    `https://openapi.programming-hero.com/api/phero-tube/videos?title=${inputText}`
  );
  const videodata = await data.json();
  displayVideos(videodata.videos);
}
function displayVideos(videos) {
  const videoContainer = document.getElementById("video-container");
  const notFoundContainer = document.getElementById("notFoundContainer");
  videoContainer.innerHTML = "";
  notFoundContainer.innerHTML = "";
  if (videos.length == 0) {
    notFoundContainer.innerHTML = `
    <div class="card bg-base-100 w-96 shadow-sm">
  <div class="card-body text-center">
  <figure>
    <img
      src="./images/Icon.png"
      alt="Shoes" />
  </figure>
    <h2 class=" text-secondary">No Videos Found!</h2>
    <p>No videos found in this category at this moment. Refresh or Try later.</p>
  </div>
  
</div>
    
    `;
    hideLoading();
    return;
  }
  videos.forEach((video) => {
    const videoCard = document.createElement("div");
    videoCard.className = "card bg-base-100 shadow-sm";

    videoCard.innerHTML = `
        
        <figure>
    <img class='h-48 w-full'
      src=${video.thumbnail} />
  </figure>
  <div class="card-body">
    <h2 class="card-title">
     ${video.title}
    </h2>
    <div class="flex justify-between items-center gap-2">
          <img class='h-10 w-10 rounded-full' src=${
            video.authors[0].profile_picture
          } alt="">
          <p class='w-full '>${video.authors[0].profile_name}
          ${
            video.authors[0].verified
              ? '<img class="h-4 w-4 inline" src="./images/social-media.png" alt="">'
              : ""
          }
          </p>
        </div>

    <div class="card-actions justify-between ">
      <div class="text-secondary">Views: ${video.others.views}</div>
      <div class="text-secondary hover:text-primary">Add to Watchlist</div>   
  </div>
  <div class="text-center" >
      <button  onclick=loadDetails('${
        video.video_id
      }') class="btn btn-wide btn-soft btn-primary">Show Details</button>
      </div>
        
        `;
    videoContainer.appendChild(videoCard);
  });
  hideLoading();
}
async function loadDetails(id) {
  const data = await fetch(
    `https://openapi.programming-hero.com/api/phero-tube/video/${id}`
  );
  const videodata = await data.json();
  displayDeatils(videodata.video);
}
function displayDeatils(videoDetails) {
  console.log(videoDetails);
  const myModal = document.getElementById("my_modal");
  myModal.showModal();
  myModal.innerHTML = `
  <div class="modal-box">
          <h3 class="text-lg font-bold">${videoDetails.title} - ${videoDetails.authors[0].profile_name}</h3>
          <figure>
    <img class='h-64 w-full my-4'
      src=${videoDetails.thumbnail} />
      <p">${videoDetails.description}</p>

  </figure>
          
          <div class="modal-action">
            <form method="dialog">
              <!-- if there is a button in form, it will close the modal -->
              <button class="btn">Close</button>
            </form>
          </div>
        </div>`;
}
function handleToggle() {
  const categoryBtns = document.querySelectorAll(".categoryBtn");
  categoryBtns.forEach((categoryBtn) => {
    categoryBtn.classList.add("btn-soft");
  });
}
async function loadVideoBYCategory(id) {
  displayLoading();
  handleToggle();
  const selectedbtn = document.getElementById(id);
  selectedbtn.classList.remove("btn-soft");
  uri = `https://openapi.programming-hero.com/api/phero-tube/category/${id}`;
  const data = await fetch(uri);
  const videodata = await data.json();
  displayVideos(videodata.category);
}
videoLoader();
