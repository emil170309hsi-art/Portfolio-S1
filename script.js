const navbar = document.getElementById("navbar");

let img = [
  {
    image: "img/sun3.png",
  },
];

for (let a = 0; a < img.length; a++) {
  let image = img[a];

  let gambar = document.createElement("img");
  gambar.src = image.image;
  gambar.style.width = "25px";
  gambar.style.height = "25px";

  navbar.appendChild(gambar);

  let body = document.body;

  function setMode(mode) {
    if (mode === "light") {
      body.classList.add("light");
    } else {
      body.classList.remove("light");
    }
  }

  gambar.addEventListener("click", function () {
    if (gambar.src.includes("sun3.png")) {
      gambar.src = "img/moon.svg";
    } else {
      gambar.src = image.image;
    }

    const isLight = body.classList.contains("light");

    if (isLight) {
      setMode("dark");
    } else {
      setMode("light");
    }
  });
}

// function setMode(mode) {
//   if (mode === "light") {
//     body.classList.add("light");

//   } else {
//     body.classList.remove("light");

//   }
// }

// tombol.addEventListener("click", function () {
//   const isLight = body.classList.contains("light");

//   if (isLight) {
//     setMode("dark");
//   } else {
//     setMode("light");
//   }
// });

let home = [
  {
    title1: "Hello,My Name Is",
    title2: "Muhammad Emil",
    title3: "And i,am a Student",
    gambar1: "img/download (3).png",
    gambar2: "img/download (1).png",
    gambar3: "img/fb1.png",
    gambar4: "img/foto emil.png",
    tombol: "Let,s go",
  },
];

const awal = document.getElementById("home-section");

for (i = 0; i < home.length; i++) {
  let awalan = home[i];

  let card = document.createElement("div");
  card.className = "home-info";

  let div = document.createElement("div");
  div.className = "home-logo";

  let div2 = document.createElement("div");
  div2.className = "home-img";

  let judul1 = document.createElement("h2");
  judul1.textContent = awalan.title1;

  let judul2 = document.createElement("h1");
  judul2.textContent = awalan.title2;

  let judul3 = document.createElement("h2");
  judul3.textContent = awalan.title3;

  let img1 = document.createElement("img");
  img1.src = awalan.gambar1;
  img1.style.width = "65px";
  img1.className="gambar-logo"

  let img2 = document.createElement("img");
  img2.src = awalan.gambar2;
  img2.style.width = "65px";
  img2.className="gambar-logo"

  let img3 = document.createElement("img");
  img3.src = awalan.gambar3;
  img3.style.width = "46px";
  img3.style.height = "46px";
  img3.className="gambar-logo"

  let img4 = document.createElement("img");
  img4.src = awalan.gambar4;
  img4.className = "image";
  img4.style.width = "400px";
  img4.style.height = "400px";

  let tombol = document.createElement("button");
  tombol.textContent = awalan.tombol;

  card.appendChild(judul1);
  card.appendChild(judul2);
  card.appendChild(judul3);

  card.appendChild(div);
  div.appendChild(img1);
  div.appendChild(img2);
  div.appendChild(img3);

  card.appendChild(tombol);

  div2.appendChild(img4);

  awal.appendChild(card);
  awal.appendChild(div2);
}

let coba = document.getElementById("coba");

let sekay = document.getElementById("test");

function setClass(mode) {
  if (mode === "tren") {
    sekay.classList.add("tren");
  } else {
    sekay.classList.remove("tren");
  }
}

coba.addEventListener("click", function () {
  const isTai = sekay.classList.contains("tren");

  let kerjaan = [
    {
      image: "img/drive.png",
      title: "Project 1",
      link: "https://drive.google.com/drive/folders/1iVzCMAPzrfnRQJlqiHM8fgeTdV6P5epL",
    },
    {
      image: "img/yutubb.png",
      title: "Project 2",
      link: "https://youtu.be/q1d3Bpd9yCU?si=eYSzgJqhqZcZyRfB",
    },
  ];

  let main = document.getElementById("test");

  if (!isTai) {
    setClass("tren");

    for (let f = 0; f < kerjaan.length; f++) {
      let kerja = kerjaan[f];

      let card = document.createElement("div");
      card.className = "project-1";

      let div = document.createElement("div");
      div.className = "projek-1";

      let title = document.createElement("p");
      title.textContent = kerja.title;
      title.className = "title-1";

      let link = document.createElement("a");
      link.textContent = "Lebih lanjut:";
      link.href = kerja.link;
      link.target = "blank";
      link.className = "link-1";

      let img = document.createElement("img");
      img.src = kerja.image;
      img.className = "img-1";

      img.style.width = "150px";
      img.style.height = "100px";

      card.appendChild(img);
      card.appendChild(title);
      card.appendChild(link);
      div.appendChild(card);
      main.appendChild(div);
    }
  } else {
    setClass("hapus");
    main.innerHTML = "";
  }
});

let coba2 = document.getElementById("coba2");

let sekat = document.getElementById("test2");

function setClas(mode) {
  if (mode === "tren2") {
    sekat.classList.add("tren2");
  } else {
    sekat.classList.remove("tren2");
  }
}
coba2.addEventListener("click", function () {
  const isYaa = sekat.classList.contains("tren2");

  let kerjan = [
    {
      image: "img/yutubb.png",
      title: "Project 1",
      link: "https://youtube.com/shorts/sGx4uC9XpGk",
    },
    {
      image: "img/drive.png",
      title: "Project 2",
      link: "https://drive.google.com/drive/folders/1oCMB3LBIm6Z83KgwVtUosFNBtB9r-16Y",
    },
  ];

  let main2 = document.getElementById("test2");

  if (!isYaa) {
    setClas("tren2");

    for (let e = 0; e < kerjan.length; e++) {
      let kerja = kerjan[e];

      let card = document.createElement("div");
      card.className = "project-1";

      let div = document.createElement("div");
      div.className = "projek-1";

      let title = document.createElement("p");
      title.textContent = kerja.title;
      title.className = "title-1";

      let link = document.createElement("a");
      link.textContent = "Lebih lanjut:";
      link.href = kerja.link;
      link.target = "blank";
      link.className = "link-1";

      let img = document.createElement("img");
      img.src = kerja.image;
      img.className = "img-1";

      img.style.width = "150px";
      img.style.height = "100px";

      card.appendChild(img);
      card.appendChild(title);
      card.appendChild(link);
      div.appendChild(card);
      main2.appendChild(div);
    }
  } else {
    setClas("hapuss");
    main2.innerHTML = "";
  }
});

let coba3 = document.getElementById("coba3");

let sekah = document.getElementById("test3");

function setKlas(mode) {
  if (mode === "tren3") {
    sekah.classList.add("tren3");
  } else {
    sekah.classList.remove("tren3");
  }
}

coba3.addEventListener("click", function () {
  const isEa = sekah.classList.contains("tren3");

  let kerjaa = [
    {
      image: "img/port.jpg",
      title: "Project 1",
      link: "https://emil170309hsi-art.github.io/Portfolio/",
    },
    {
      image: "img/gitt.png",
      title: "Project 2",
      link: "https://github.com/emil170309hsi-art/Project-coding.git",
    },
  ];

  let main3 = document.getElementById("test3");

  if (!isEa) {
    setKlas("tren3");
    for (let e = 0; e < kerjaa.length; e++) {
      let kerja = kerjaa[e];

      let card = document.createElement("div");
      card.className = "project-1";

      let div = document.createElement("div");
      div.className = "projek-1";

      let title = document.createElement("p");
      title.textContent = kerja.title;
      title.className = "title-1";

      let link = document.createElement("a");
      link.textContent = "Lebih lanjut:";
      link.href = kerja.link;
      link.target = "blank";
      link.className = "link-1";

      let img = document.createElement("img");
      img.src = kerja.image;
      img.className = "img-1";

      img.style.width = "150px";
      img.style.height = "100px";

      card.appendChild(img);
      card.appendChild(title);
      card.appendChild(link);
      div.appendChild(card);
      main3.appendChild(div);
    }
  } else {
    setKlas("hapuss");
    main3.innerHTML = "";
  }
});
