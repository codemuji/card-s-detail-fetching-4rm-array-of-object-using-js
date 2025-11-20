const people = [
  {
    name: "Aarav Sharma",
    image: "https://plus.unsplash.com/premium_photo-1763265290072-6e127ae83e46?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    about:
      "A dedicated learner who loves solving complex problems and improving everyday.",
    tag1: "Hardworker",
    tag2: "Overachiever",
  },
  {
    name: "Meera Khanna",
    image: "https://images.unsplash.com/photo-1763063556535-5f6174a5c5d4?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    about: "Creative thinker with a passion for designing digital experiences.",
    tag1: "Creative",
    tag2: "Focused",
  },
  {
    name: "Rahul Verma",
    image: "https://plus.unsplash.com/premium_photo-1763034282940-97ab0a6a24e2?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    about:
      "Tech enthusiast who enjoys building web applications and exploring new tools.",
    tag1: "Innovator",
    tag2: "Problem Solver",
  },
  {
    name: "Sara Malik",
    image: "https://images.unsplash.com/photo-1762810543525-189cc724409f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    about:
      "A strong communicator who believes in teamwork and continuous growth.",
    tag1: "Leader",
    tag2: "Motivated",
  },
];

var sum = '';

people.forEach(function(elem){
  sum = sum + `<div class="card poppins-regular">
    <img src="${elem.image}" alt="Logo" />
      <div class="title">
          <h3 id="name">${elem.name}</h3>
          <i class="ri-verified-badge-fill"></i>
      </div>
      <p id="about">
      ${elem.about}
      </p>
      <div class="tags">
          <p id="tag1"> <i class="ri-user-2-fill"></i>${elem.tag1}</p>
          <div id="tag2"> <i class="ri-medal-line"></i>${elem.tag2}</div>
      </div>
  </div>`
})

var main = document.querySelector("main");
main.innerHTML = sum;