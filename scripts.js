
    // Responsive Navbar Toggle
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navLinks");

    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("show");
      hamburger.classList.toggle("active");
    });


    // gallery
    

// FILTERING
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    galleryItems.forEach(item => {
      if(filter==='all' || item.dataset.category===filter){
        item.classList.remove('hidden');
      }else{ item.classList.add('hidden'); }
    });
  });
});

// HEART LIKE
document.querySelectorAll('.heart').forEach(heart => {
  heart.addEventListener('click', e=>{
    e.preventDefault();
    heart.classList.toggle('active');
  });
});

// REFRESH BUTTON
document.querySelectorAll('.refresh').forEach(refresh=>{
  refresh.addEventListener('click', e=>{
    e.preventDefault();
    const heart = refresh.closest('.gallery-item').querySelector('.heart');
    heart.classList.remove('active');
  });
});

// EYE BUTTON - MODAL
const modal = document.getElementById('modal');
const modalImg = modal.querySelector('img');
const closeModal = document.getElementById('closeModal');

document.querySelectorAll('.eye').forEach(eye=>{
  eye.addEventListener('click', e=>{
    e.preventDefault();
    const src = eye.closest('.gallery-item').querySelector('img').src;
    modalImg.src = src;
    modal.style.display = 'flex';
  });
});

closeModal.addEventListener('click', ()=>{ modal.style.display='none'; });
window.addEventListener('click', e=>{
  if(e.target==modal){ modal.style.display='none'; }
});

// ADD TO CART FUNCTIONALITY
document.querySelectorAll('.add-cart').forEach(button=>{
  button.addEventListener('click', e=>{
    e.preventDefault();
    button.textContent = 'Added';
    button.classList.add('added');
    // Optional: revert after 2s
    setTimeout(()=>{
      button.textContent = 'Add to Cart';
      button.classList.remove('added');
    }, 2000);
  });
});

// shop

  const images = document.querySelectorAll('.product-images img');
  let currentIndex = 0;

  const showImage = (index) => {
    images.forEach((img, i) => img.classList.toggle('active', i === index));
  }

  document.getElementById('prev').addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage(currentIndex);
  });

  document.getElementById('next').addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
  });
