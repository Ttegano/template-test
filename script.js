const imageContainer = document.getElementById('image-container');
const loader = document.getElementById('loader');
let photosArray = [];
let ready = false;
let imagesLoaded = 0;
let totalImages = 0;

// unsplash api

const count = 30;
const apiKey = '83_XFXblZvZ3TJpdHZdkL9MEOC4F02GjKSCsbJqRJvA';
 
const apiUrl = `https://api.unsplash.com/photos/random/?client_id=${apiKey}&count=${count}
`;

// check if all images were loaded
function imageLoaded(){
  imagesLoaded++;
  console.log(imagesLoaded);
  if(imagesLoaded === totalImages){
    ready = true;
    loader.hidden = true;
    console.log('ready =', ready);
  }
}

// create elements for links and photos add them to the dom
function displayPhotos() {
  imagesLoaded = 0;
  totalImages = photosArray.length;
  console.log('total images', totalImages);
  photosArray.forEach((photo)=>{
    const item = document.createElement('a');
    item.href = photo.links.html;
    item.target = "_blank";

    // create img element for each photo

    const img = document.createElement('img');
    img.src = photo.urls.regular;
    img.alt = photo.alt_description;
    img.title = photo.alt_description;

    // event listener,check when each is finished loading
      img.addEventListener('load', imageLoaded);

    // put the elements inside the image container
    img.appendChild(item);
    imageContainer.appendChild(img);
    
  });
}


// get photos from unsplash api

async function getPhotos() {
  try {
    const response = await fetch(apiUrl);
    photosArray = await response.json();
    displayPhotos();

  } catch (error) {
    console.log('there is an error')
  }
}

// check to see if scrolling near bottom of page loads more photos
window.addEventListener('scroll',()=>{
  if(window.innerHeight + window.scrollY >= 
    document.body.offsetHeight - 1000 && ready
  ){
    ready = false;
    getPhotos();
  }
});

// on load
getPhotos();