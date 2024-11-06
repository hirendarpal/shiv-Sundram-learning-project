  // Function to generate random prices
  function generateRandomPrice(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Function to calculate discount price
function calculateDiscount(price, discount) {
    return price - (price * (discount / 100));
}

// Generate prices for each card and update the HTML
for (let i = 1; i <= 4; i++) {
    let originalPrice = generateRandomPrice(1000, 5000); // Random price between 1000 and 5000
    let discountedPrice = calculateDiscount(originalPrice, 30); // 30% off

    document.getElementById(`originalPrice${i}`).textContent = `₹${originalPrice}`;
    document.getElementById(`discountedPrice${i}`).textContent = `₹${discountedPrice.toFixed(2)}`;
}

function toggleMenu() {
  const mobileMenu = document.querySelector('.mobile-menu');
  mobileMenu.style.display = mobileMenu.style.display === 'block' ? 'none' : 'block';
}

const overlay = document.querySelector(".over-lay");
const closebtn = document.querySelector(".close-btn");
const profile = document.querySelector(".profile");
const body = document.querySelector("body");
const password = document.querySelector("#password");
const EyeIcon = document.querySelector("#eye-icon");
const Bar = document.querySelector(".menu");
const IconBox = document.querySelector(".icon-box");
const SubBrand = document.querySelector(".sub-brands")
const sidebar = document.querySelector(".sidebar");
const closeSidebar = document.querySelector(".close-sidebar i");
const profileInner = document.querySelector(".profile-inner")


//profile.addEventListener("click",() => {
//    overlay.classList.add("top")
//    body.style.overflowY = 'hidden';
//});
closebtn.addEventListener("click",() => {
    overlay.classList.remove("top")
    body.style.overflowY = 'auto';
});
overlay.addEventListener("click",(e) => {
    if(e.target === overlay){
    overlay.classList.remove("top")
    body.style.overflowY = 'auto';
    }
})

EyeIcon.addEventListener("click",() => {
    if(password.type === "password"){
        password.type = "text";
        EyeIcon.src = "Images/view.png";
    }else{
        password.type = "password";
        EyeIcon.src = "Images/hide.png"
    }
});
Bar.addEventListener("click",() => {
    sidebar.classList.add("left");
    body.style.overflowX = 'hidden';
    body.style.overflowY = 'hidden';
})
sidebar.addEventListener("click",(e) => {
    if(e.target === sidebar){
    sidebar.classList.remove("left")
    body.style.overflowX = 'auto';
    body.style.overflowY = 'auto';
    }
})
closeSidebar.addEventListener("click",() => {
    sidebar.classList.remove("left")
    body.style.overflowX = 'auto';
    body.style.overflowY = 'auto';
})

profileInner.addEventListener("click", () => {
    overlay.classList.add("top")
    body.style.overflowY = 'hidden';
})