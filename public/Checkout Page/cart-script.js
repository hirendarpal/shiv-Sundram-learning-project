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

const overlay = document.querySelector(".over-lay");
const closebtn = document.querySelector(".close-btn");
const profile = document.querySelector("#profile");
const body = document.querySelector("body");
const password = document.querySelector("#password");
const EyeIcon = document.querySelector("#eye-icon");
const Bar = document.querySelector(".menu");
const IconBox = document.querySelector(".icon-box");
const SubBrand = document.querySelector(".sub-brands")
const sidebar = document.querySelector(".sidebar");
const closeSidebar = document.querySelector(".close-sidebar i");
const profileInner = document.querySelector(".profile-inner")


profile.addEventListener("click",() => {
    overlay.classList.add("top")
    body.style.overflowY = 'hidden';
});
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

// Dark and light mode

const DarkLightbtn = document.querySelector(".light-dark-btn");
const sunmoonimg = document.querySelector(".sun-moon-image");
const DarkLightContainer = document.querySelector(".dark-light");
const navbar = document.querySelector(".navbar");
const serachInput = document.querySelector(".search-input input");
const customIcon = document.querySelectorAll(".custom-icon");
const SubBrandA = document.querySelectorAll(".sub-brands a");
const footer = document.querySelector(".footer");
const footerP = document.querySelectorAll(".footer p");
const footerh4 = document.querySelectorAll(".footer h4");
const footerA = document.querySelectorAll(".footer a");
const circle = document.querySelector(".circle");
const cart = document.querySelector("#cart");
const headline = document.querySelector(".headline");
const divider = document.querySelector(".divider");
const CartWrapper = document.querySelector(".cart-wrapper");


let darkmode = localStorage.getItem('darkmode');

const enableDarkMode = () => {
    CartWrapper.style.backgroundColor = "var(--Dark)";
    CartWrapper.style.color = "white";
    CartWrapper.style.boxShadow = "0 0.5px 5px white";
    circle.classList.add("circle-active");
    divider.style.backgroundColor = 'white';
    cart.style.color = "white";
    headline.style.color = "black";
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
    CartWrapper.style.backgroundColor = "white";
    CartWrapper.style.color = "black";
    CartWrapper.style.boxShadow = "0 2px 8px gray";
    circle.classList.remove("circle-active");
    divider.style.backgroundColor = 'black';
    cart.style.color = "black"
    headline.style.color = "black";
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
    enableDarkMode()
}

DarkLightContainer.addEventListener("click", () => {
    darkmode = localStorage.getItem('darkmode')
    darkmode !== "active" ? enableDarkMode() : LightMode()
});

// Product Page

const Boxs = document.querySelectorAll(".box");
const OuterBoxs = document.querySelectorAll(".outerbox");
const Product = document.querySelector(".product img");
const Increment = document.querySelector("#increment");
const Decrement = document.querySelector("#decrement");
const quentitynumber = document.querySelector("#quentityvalue");
const Imagesbox = document.querySelector(".imagesbox");


Boxs.forEach((ef, index1) => {
    ef.addEventListener("mouseover", (eve) => {
        [...Imagesbox.children].forEach((es,index2) => {
            if(index1 <= index2){
                OuterBoxs[index1].classList.add("green");
                Product.src = eve.target.src;
            }
            es.classList.remove("green");
        })
    });
});

let quentityvalue = [1];

function Incrementfun() {
    quentityvalue++
    quentitynumber.innerText = quentityvalue;
}

function Decrementfun() {
    if(quentityvalue > 1){
        quentityvalue--
        quentitynumber.innerText = quentityvalue;
    }
}

Increment.addEventListener("click",Incrementfun)
Decrement.addEventListener("click",Decrementfun)