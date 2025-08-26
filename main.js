
const cards = [
    {
        name: "Critiano Ronaldo - Manchester United",
        age: 21,
        img: "./img/card1.jpg",
    },
    {
        name: "Critiano Ronaldo - Real Madrid",
        age: 21,
        img: "./img/card2.jpg",
    },
    {
        name: "Cristiano Ronaldo - Juventus",
        age: 21,
        img: "./img/card3.jpg",
    },
    {
        name: "Critiano Ronaldo - Al Nassr",
        age: 21,
        img: "./img/card4.jpg",
    },
];

const container = document.querySelector("#card-container");
// Buttons
const dislikeBtn = document.querySelector("#dislike");
const likeBtn = document.querySelector("#like");

// Render card
cards.forEach((person) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<img src = "${person.img}" alt = "${person.name}"  draggable="false">
    <h3>${person.name}, ${person.age}</h3>`;
    container.appendChild(card);
});

// Card trên cùng
let currentCard = container.querySelector(".card:last-child");
let startX;

// Xử lý drag 
function dragStart(e) {
    startX = e.type.includes("mouse") ? e.clientX : e.touches[0].clientX;

    // currentCard.style.transition = "none";
    currentCard.classList.add("grabbing");

    document.addEventListener("mousemove", dragMove);
    document.addEventListener("mouseup", dragEnd);
    document.addEventListener("touchmove", dragMove);
    document.addEventListener("touchend", dragEnd);
}

function dragMove(e) {
    if (!currentCard) return;
    let x = e.type.includes("mouse") ? e.clientX : e.touches[0].clientX;
    let deltaX = x - startX;

    // Di chuyển card
    currentCard.style.transform = `translateX(${deltaX}px) rotate(${deltaX / 10}deg)`;

    // Trả ra màu tương ứng khi kéo về trái hoặc phải
    if (deltaX < -50) {
        currentCard.style.border = "4px solid red";
        dislikeBtn.classList.add("active");
        likeBtn.classList.remove("active");
    } else if (deltaX > 50) {
        currentCard.style.border = "4px solid #00b900";
        likeBtn.classList.add("active");
        dislikeBtn.classList.remove("active");
    } else {
        currentCard.style.border = "4px solid transparent";
        dislikeBtn.classList.remove("active");
        likeBtn.classList.remove("active");
    }
};

function dragEnd(e) {
    if (!currentCard) return;
    let x = e.type.includes("mouse") ? e.clientX : e.changedTouches[0].clientX;
    let deltaX = x - startX;

    //reset border trên card và button
    dislikeBtn.classList.remove("active");
    likeBtn.classList.remove("active");

    if (Math.abs(deltaX) > 100) {
        let direction = deltaX > 0 ? "right" : "left";
        // chọn hướng ở hàm swipecard
        swipeCard(direction);
    } else {
        currentCard.style.transform = "translateX(0) rotate(0)";
        currentCard.style.border = "4px solid transparent";
    }

    document.removeEventListener("mousemove", dragMove);
    document.removeEventListener("mouseup", dragEnd);
    document.removeEventListener("touchmove", dragMove);
    document.removeEventListener("touchend", dragEnd);
};

// Xử lý swipa card và nút bấm
function swipeCard(direction) {
    if (!currentCard) return;

    currentCard.style.transition = "transform 0.5s ease, opacity 0.5s ease";
    currentCard.style.transform =
        direction === "right" 
        ? "translateX(1000px) rotate(30deg)"
        : "translateX(-1000px) rotate(-30deg)";
    currentCard.style.opacity = 0;

    setTimeout(() => {
        currentCard.remove();
        currentCard = container.querySelector(".card:last-child");
        if (currentCard) {
            currentCard.addEventListener("mousedown", dragStart);
            currentCard.addEventListener("touchstart", dragStart);
        }
    }, 500);
}

dislikeBtn.addEventListener("click", () => swipeCard("left"));
likeBtn.addEventListener("click", () => swipeCard("right"));

// Gán event ban đầu để drag trên thẻ
if (currentCard) {
    currentCard.addEventListener("mousedown", dragStart);
    currentCard.addEventListener("touchstart", dragStart);
}



