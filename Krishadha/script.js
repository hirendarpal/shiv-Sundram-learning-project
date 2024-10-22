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
