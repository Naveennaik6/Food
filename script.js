const dishes = [
  {
    name: "Margherita Pizza",
    description: "Classic pizza with tomato, mozzarella, and basil.",
    price: "₹299",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Chicken Biryani",
    description: "Aromatic basmati rice with spiced chicken.",
    price: "₹399",
    image: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTnA541iwMT222zJe9z9EeIFNffyRt2jNd2EfTt6_8lMesOE64s7Mg1wSrT8-6Gpe5lwCo_LGJZc5qdE_bAbnr_o2Dr1DyMKTQtXthkT4jO"
  },
  {
    name: "Veg Burger",
    description: "Grilled veggie patty with fresh veggies and sauce.",
    price: "₹199",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Pasta Alfredo",
    description: "Creamy Alfredo sauce with fettuccine pasta.",
    price: "₹349",
    image: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQCw6BIxXYCL_0vnBpDU0CuE0bxywUIb6ymuiK_dpJfE4wtcyD6RctebE55s7mwjVWF5QsAF-W411ro9QoHlFzh61PIDRYpn_jQgJLSn2wy"
  },
  {
    name: "Paneer Tikka",
    description: "Grilled paneer cubes marinated in spices.",
    price: "₹249",
    image: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRgN-E3QqpuDjvmu64yVcc9koZwCN_93XSOq717DVR9WB6s5l6x-0pYcwhbjHHq5TrfEMJTw00YJRwyNzeY-8J7xj5MlFkDKh5k8k0_uKJR"
  },
  {
    name: "Caesar Salad",
    description: "Fresh lettuce, croutons, and Caesar dressing.",
    price: "₹149",
    image: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQVLgch0R4vnVxYoOkum6G5jpbS58nQy5U5aeX0TcUhiu7o40WW5lkTFfU5q0TLTP6bXJnbNIsoXc43DRZKL4L62-wfewn8NEFPgRAUNA-z"
  },
  {
    name: "Butter Chicken",
    description: "Tender chicken in creamy tomato gravy.",
    price: "₹449",
    image: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRc3IqJnTOgpWtX02OK2F3e5ydn0ahUaQBKs2Cee4F-UHW0l9FiialxvWmyq1EP22rgOaIyJLk3jLF2T0DGl6Sa1YYtZ6utqAakVUrJHhlPBA"
  },
  {
    name: "Sushi Platter",
    description: "Assorted sushi rolls with fresh ingredients.",
    price: "₹499",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Tacos",
    description: "Mexican tacos with beef, veggies, and salsa.",
    price: "₹229",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMqGg3PlU4hjISEuNUH-wW0doQCAL5jxiyW788fAE-luTuY4pFPecRBwvpz0qQNEAAzyFjuG8r0cwb3IptU_Ob9czXAYRgtBA_y6ETA5n5"
  },
  {
    name: "Chocolate Cake",
    description: "Rich chocolate cake with creamy frosting.",
    price: "₹129",
    image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcS3JLQh64bEtIQDqGPv0L5bKzfbpSWwHmfKQfOVqhevvUnPfb3HrxT1mRar10ReItDSQOc1fKeeygddgBg8Tgt5iYMKa2TbKyOOiS1Ad5-H"
  },
  {
    name: "Masala Dosa",
    description: "Crispy South Indian crepe stuffed with spicy potato filling.",
    price: "₹179",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyPU7w8Xf83cw_fH9rXZ-gUUIOgfrWPbqocdSV_2KB861Jmpcb1L4sIW6zHb56oedrQxs5HPh6rp0WRw13W49kzNiJiLVcO6R1MJfEB_rH"
  },
  {
    name: "Gulab Jamun",
    description: "Soft milk-solid balls soaked in sweet syrup.",
    price: "₹99",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWcWLFa9qpPUc3HWCJTbSLMsu9L9hKnx5LKPeD9VCwQ537QNPh5Tw1H_ErMPs-ZGt9vBkOU8zVgr-AupGEIP2lyzn1VlPHqcUzz26hOHf4AQ"
  }
];


const cardsContainer = document.getElementById('food-cards');
dishes.forEach((dish, idx) => {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <img src="${dish.image}" alt="${dish.name}">
    <h2>${dish.name}</h2>
    <p>${dish.description}</p>
    <p class="price">Price: <strong>${dish.price}</strong></p>
    
    <button class="confirm-order-btn" onclick="openBookingModal('${dish.name}')">Confirm Your Order</button>
  `;

window.openBookingModal = function(dishName) {
  const modal = document.getElementById('booking-modal');
  const selectedDishSpan = document.getElementById('selected-dish');
  const bookingForm = document.getElementById('booking-form');
  const bookingSuccess = document.getElementById('booking-success');
  selectedDishSpan.textContent = dishName;
  bookingForm.style.display = 'block';
  bookingSuccess.style.display = 'none';
  modal.style.display = 'block';
}
  cardsContainer.appendChild(card);
});


// Modal and booking logic
const modal = document.getElementById('booking-modal');
const closeModal = document.getElementById('close-modal');
const selectedDishSpan = document.getElementById('selected-dish');
const bookingForm = document.getElementById('booking-form');
const bookingSuccess = document.getElementById('booking-success');

window.bookDish = function(dishName) {
  alert("You have selected '" + dishName + "'.");
};

closeModal.onclick = function() {
  modal.style.display = 'none';
};

window.onclick = function(event) {
  if (event.target === modal) {
    modal.style.display = 'none';
  }
};

bookingForm.onsubmit = function(e) {
  e.preventDefault();
  const name = document.getElementById('user-name').value;
  const phone = document.getElementById('user-phone').value;
  const address = document.getElementById('user-address').value;
  const payment = document.getElementById('user-payment').value;
  const dish = selectedDishSpan.textContent;
  bookingForm.style.display = 'none';
  bookingSuccess.textContent = `Thank you, ${name}! Your booking for '${dish}' is confirmed. Payment Method: ${payment}`;
  bookingSuccess.style.display = 'block';
  // Save booking details to localStorage for booking.html page
  localStorage.setItem('bookingDish', dish);
  localStorage.setItem('bookingName', name);
  localStorage.setItem('bookingPhone', phone);
  localStorage.setItem('bookingAddress', address);
  localStorage.setItem('bookingPayment', payment);
}

