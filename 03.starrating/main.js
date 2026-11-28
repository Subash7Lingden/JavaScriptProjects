// const stars = document.querySelectorAll(".star-rating-container .fa-star");
// const selectedRatingValueText = document.querySelector(".selected-rating-value");

// let currentTotalSelectedStars = -1;

// stars.forEach((starItem, index) => {
//     starItem.dataset.rating = index + 1;
//     starItem.addEventListener('mouseover', handleMouseOver)
//     starItem.addEventListener('click', handleOnClick);
//     starItem.addEventListener('mouseleave', handleMouseLeave);
// })

// function handleMouseOver(event) {
//     const currentRatingValue = event.target.dataset.rating;
//     if(!currentRatingValue) return
//     else handleUpdateRatingState(currentRatingValue); 
// }

// function handleUpdateRatingState(getCurrentRatingValue) {
//     for(let i=0; i<5; i ++) {
//         if (index < ratingValue) {
//             stars.classList.add("active");
//         } else {
//             stars.classList.remove("active");
//         }

//     }
// }
// function handleOnClick(event) {
//     currentTotalSelectedStars = Number(event.currentTarget.dataset.rating)
//      selectedRatingValueText.textContent = currentTotalSelectedStars;

// }

// // Restore selected rating when mouse leaves
// const starContainer = document.querySelector(".star-rating-container");

// starContainer.addEventListener("mouseleave", function () {
//     handleUpdateRatingState(currentTotalSelectedStars);
// });




// 

const stars = document.querySelectorAll(".fa-star-o");
const selectedRatingValueText = document.querySelector(
  ".selected-rating-value"
);

let currentTotalSelectedStars = -1;

stars.forEach((starItem, index) => {
  starItem.dataset.rating = index + 1;
  starItem.addEventListener("mouseover", handleMouseOver);
  starItem.addEventListener("click", handleOnClick);
  starItem.addEventListener("mouseleave", handleMouseLeave);
});

function handleMouseOver(event) {
  const currentRatingValue = event.target.dataset.rating;
  if (!currentRatingValue) return;
  else handleUpdateRatingState(currentRatingValue);
}

function handleUpdateRatingState(getCurrentRatingValue) {
  for (let i = 0; i < 5; i++) {
    if (i < getCurrentRatingValue) {
      stars[i].classList.replace("fa-star-o", "fa-star");
    } else {
      stars[i].classList.replace("fa-star", "fa-star-o");
    }
  }
}

function handleOnClick(event){
    const currentRatingValue = event.target.dataset.rating;
    currentTotalSelectedStars = currentRatingValue;
    handleUpdateRatingState(currentTotalSelectedStars)
    selectedRatingValueText.textContent = currentTotalSelectedStars
}

function handleMouseLeave(){
  handleUpdateRatingState(currentTotalSelectedStars)
}