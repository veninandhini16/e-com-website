

    const images = document.querySelectorAll('.slider img');
    let index = 0;

    function changeImage() {
      images[index].classList.remove('active');
      index = (index + 1) % images.length;
      images[index].classList.add('active');
    }

    // Every 4 seconds (2s visible + 1.5s fade)
    setInterval(changeImage, 4000);

     // Hamburger toggle
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('show');
    });

    // fourthsection

    // Filter Functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const products = document.querySelectorAll('.product-card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove active class from all buttons
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const category = btn.getAttribute('data-category');

    products.forEach(product => {
      if (category === 'all' || product.dataset.category.includes(category)) {
        product.style.display = 'block';
      } else {
        product.style.display = 'none';
      }
    });
  });
});


  const track = document.querySelector('.gallery-track');
  const rightArrow = document.querySelector('.right-btn');
  const leftArrow = document.querySelector('.left-btn');

  // Duplicate images for looping
  const pics = Array.from(track.children);
  pics.forEach(photo => {
    const copy = photo.cloneNode(true);
    track.appendChild(copy);
  });

  let xOffset = 0;
  const moveDistance = 220;

  rightArrow.addEventListener('click', () => {
    xOffset += moveDistance;
    if (xOffset >= track.scrollWidth / 2) {
      xOffset = 0;
      track.scrollLeft = 0;
    } else {
      track.scrollTo({ left: xOffset, behavior: 'smooth' });
    }
  });

  leftArrow.addEventListener('click', () => {
    xOffset -= moveDistance;
    if (xOffset < 0) {
      xOffset = track.scrollWidth / 2 - moveDistance;
      track.scrollLeft = track.scrollWidth / 2;
    }
    track.scrollTo({ left: xOffset, behavior: 'smooth' });
  });


