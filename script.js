function toggleMenu() {
  const navLinks = document.getElementById("navLinks");
  navLinks.classList.toggle("show");
}

function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const formMsg = document.getElementById("formMsg");

  if (!name || !email || !message) {
    formMsg.style.color = "red";
    formMsg.textContent = "All fields are required!";
    return false;
  }

  formMsg.style.color = "green";
  formMsg.textContent = "Thank you for volunteering!";
  return false; // prevent actual submission for demo
}

const images = [
  "https://www.ngoregistration.org/wp-content/uploads/2014/07/adjustment-of-premium-subsidy-related-to-ngo.jpg",
  "https://media.istockphoto.com/id/518307145/photo/african-chidrens-hands.jpg?s=612x612&w=0&k=20&c=wjcf-f5j_uZ8nADYxGcOMsuKPUq0V-E4rBHGVJkJ0i0=",
  "https://sukarya.org/wp-content/uploads/2020/01/By-educating-the-slum-children-Sukarya-wants-to-become-them-powerful.jpg",
  "https://serudsindia.org/wp-content/uploads/2019/11/99A0676-min-1024x683.jpg"
];

let index = 0;
const slideshow = document.getElementById("slideshow");

function changeBackground() {
  slideshow.style.backgroundImage = `url('${images[index]}')`;
  index = (index + 1) % images.length;
}

changeBackground(); // Set initial image
setInterval(changeBackground, 2000); // Change every 5 seconds
