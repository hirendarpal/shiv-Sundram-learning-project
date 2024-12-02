  // Function to generate random prices
// function generateRandomPrice(min, max) {
//     return Math.floor(Math.random() * (max - min + 1)) + min;
// }

// // Function to calculate discount price
// function calculateDiscount(price, discount) {
//     return price - (price * (discount / 100));
// }

// // Generate prices for each card and update the HTML
// for (let i = 1; i <= 4; i++) {
//     let originalPrice = generateRandomPrice(1000, 5000); // Random price between 1000 and 5000
//     let discountedPrice = calculateDiscount(originalPrice, 30); // 30% off

//     //document.getElementById(`originalPrice${i}`).textContent = `₹${originalPrice}`;
//     //document.getElementById(`discountedPrice${i}`).textContent = `₹${discountedPrice.toFixed(2)}`;
// }

// function toggleMenu() {
//   const mobileMenu = document.querySelector('.mobile-menu');
//   mobileMenu.style.display = mobileMenu.style.display === 'block' ? 'none' : 'block';
// }

const child = document.querySelectorAll(".child");
const main = document.querySelector(".main")

let slidernav = 0;
let childlength = child.length;

const nextfun = () => {
    main.style.left = `-${slidernav * 100}%`;
    slidernav++
}

const startfun = () => {
    main.style.left = `${0}%`;
    slidernav = 0;
}

const movefun = () => {
    slidernav < childlength ? nextfun() : startfun()
}

setInterval(movefun,5000);

const overlay = document.querySelector(".over-lay");
const closebtn = document.querySelector(".close-btn");
const profile = document.querySelector("#profile");
const body = document.querySelector("body");
const password = document.querySelector("#password");
const EyeIcon = document.querySelector("#eye-icon");
const Bar = document.querySelector(".menu");
const IconBox = document.querySelector(".icon-box");
const SubBrand = document.querySelector(".sub-brands");
const sidebar = document.querySelector(".sidebar");
const closeSidebar = document.querySelector(".close-sidebar i");
const profileInner = document.querySelector(".profile-inner");


profile.addEventListener("click",() => {
    overlay.classList.add("top");
    body.style.overflowY = 'hidden';
});
closebtn.addEventListener("click",() => {
    overlay.classList.remove("top");
    body.style.overflowY = 'auto';
});
overlay.addEventListener("click",(e) => {
    if(e.target === overlay){
    overlay.classList.remove("top");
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

//for first slider

const ImageBox = document.querySelector(".first-slides");
const moveimage = document.querySelectorAll(".first-slide");

let slidernum = 0;

const totalSlides = moveimage.length;

function showSlide() {
    const decrement = -slidernum * 100;

    ImageBox.style.transform = `translateX(${decrement}%)`;

    slidernum = (slidernum + 1) % totalSlides;
}

setInterval(showSlide, 3000);

// for second slider

const ImageBox2 = document.querySelector(".second-slides");
const moveimage2 = document.querySelectorAll(".second-slide");

let slidernum2 = 0;

const totalSlides2 = moveimage.length;

function showSlide2() {
    const decrement = -slidernum2 * 100;

    ImageBox2.style.transform = `translateX(${decrement}%)`;

    slidernum2 = (slidernum2 + 1) % totalSlides2;
}

setInterval(showSlide2, 3000);

// Dark Light Mode

const DarkLightbtn = document.querySelector(".light-dark-btn");
const sunmoonimg = document.querySelector(".sun-moon-image");
const DarkLightContainer = document.querySelector(".dark-light");
const navbar = document.querySelector(".navbar");
const serachInput = document.querySelector(".search-input input");
const customIcon = document.querySelectorAll(".custom-icon");
const SubBrandA = document.querySelectorAll(".sub-brands a");
const Tag = document.querySelector(".tag");
const footer = document.querySelector(".footer");
const footerP = document.querySelectorAll(".footer p");
const footerh4 = document.querySelectorAll(".footer h4");
const footerA = document.querySelectorAll(".footer a");
const circle = document.querySelector(".circle");
const cart = document.querySelector("#cart"); 
const headline = document.querySelector(".headline");
const divider = document.querySelector(".divider");


let darkmode = localStorage.getItem('darkmode');

const DarkMode = () => {
    circle.classList.add("circle-active");
    divider.style.backgroundColor = 'white';
    cart.style.color = "white";
    DarkLightContainer.style.backgroundColor = "var(--Dark)";
    body.style.backgroundColor = "var(--Dark)";
    navbar.style.backgroundColor = "var(--Dark)";
    navbar.style.color = "white";
    body.style.color = "white";
    serachInput.style.backgroundColor = "var(--Dark)";
    serachInput.style.border = "1px solid white"
    serachInput.style.color = "white";
    SubBrandA[0].style.color = "white";
    SubBrandA[1].style.color = "white";
    Tag.style.color = "white";
    footer.style.backgroundColor = "#1A1A1A";
    footerP[0].style.color = "white";
    footerP[1].style.color = "white";
    footerP[2].style.color = "white";
    footerh4[0].style.color = "white";
    footerh4[1].style.color = "white";
    footerh4[2].style.color = "white";
    footerA[0].style.color = "white";
    footerA[1].style.color = "white";
    footerA[2].style.color = "white";
    footerA[3].style.color = "white";
    localStorage.setItem('darkmode','active')
}

const LightMode = () => {
    circle.classList.remove("circle-active");
    divider.style.backgroundColor = 'black';
    cart.style.color = "black"
    DarkLightContainer.style.backgroundColor = "white";
    body.style.backgroundColor = "white";
    body.style.color = "black";
    navbar.style.backgroundColor = "white";
    navbar.style.color = "black"
    serachInput.style.backgroundColor = "white";
    serachInput.style.border = "1px solid black";
    serachInput.style.color = "black";
    SubBrandA[0].style.color = "black";
    SubBrandA[1].style.color = "black";
    Tag.style.color = "black";
    footer.style.backgroundColor = "#f7f7f5"
    footerP[0].style.color = "black";
    footerP[1].style.color = "black";
    footerP[2].style.color = "black";
    footerh4[0].style.color = "black";
    footerh4[1].style.color = "black";
    footerh4[2].style.color = "black";
    footerA[0].style.color = "black";
    footerA[1].style.color = "black";
    footerA[2].style.color = "black";
    footerA[3].style.color = "black" 
    localStorage.setItem('darkmode', null)
}

if(darkmode === 'active'){
    DarkMode()
}

DarkLightContainer.addEventListener("click", () => {
    darkmode = localStorage.getItem('darkmode')
    darkmode !== "active" ? DarkMode() : LightMode()
});
