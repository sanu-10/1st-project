const menu = document.getElementById("menu");
const nav = document.querySelector("header nav");

menu.addEventListener("click", (e) => {
  e.preventDefault();
  nav.classList.toggle("open");
});



// dark mode /light mode
const toggleBtn = document.getElementById("theme-toggle");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){
        toggleBtn.textContent = "☀️";
    } else {
        toggleBtn.textContent = "🌙";
    }
});

// typing animated
var typed= new Typed(".typing",{
  strings:[
    "Fullstack Developer",
    "Fronted Developer",
    "Backend Developer",
    "Software Developer"
  ],
  typeSpeed:70,
  backSpeed:50,
  backDelay:1000,
  loop:true
});



const skillObserverOptions = {
  threshold: 0.3
};
const observer = new IntersectionObserver((entries,observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const progressBars = entry.target.querySelectorAll(".skill-progress");
      progressBars.forEach((bar) => {
        const progress = bar.getAttribute("data-progress");
        bar.style.transform = `scalex(${progress/ 100})`;
      });
      observer.unobserve(entry.target);
    }
  });
}, skillObserverOptions);

const skillsSection = document.querySelector(".skills");
if (skillsSection) {
  observer.observe(skillsSection);
}

// Portfolio Filter
const filterBtns = document.querySelectorAll(".filter-btn");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.getAttribute("data-filter");

    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    portfolioItems.forEach((item) => {
      if (filter === "all" || item.getAttribute("data-category") === filter) {
        item.style.display = "block";
        setTimeout(() => {
          item.style.opacity = "1";
          item.style.transform = "scale(1)";
        }, 10);
      } else {
        item.style.opacity = "0";
        item.style.transform = "scale(0.8)";
        setTimeout(() => {
          item.style.display = "none";
        }, 300);
      }
    });
  });
});

// contact section

  const contactForm=document.getElementById("contactForm");
  contactForm.addEventListener("submit", (e)=> {
    e.preventDefault();
    console.log("submited");

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const loader = document.getElementById("loader");

    if(name === "" || email === "" || message === "") {
        showPopup("Please fill all fields!", "red");
        
        return;
    }

    if(!email.includes("@")) {
        showPopup("Enter a valid email!", "red");
        return;
    }

    // Show loader
    loader.style.display = "block";

    // Fake sending delay (2 seconds)
    setTimeout(() => {
        loader.style.display = "none";

        showPopup("message sent successfully","green");

      

        document.getElementById("contactForm").reset();
    }, 2000);
});

function showPopup(text, color) {
    const popup = document.getElementById("popup-text");
    popup.textContent = text;
            // Play Sound
            document.getElementById("success-sound").play();

    alert(text);
    popup.style.background = color;
    popup.classList.add("show");

    setTimeout(() => {
        popup.classList.remove("show");
    }, 3000);
}





