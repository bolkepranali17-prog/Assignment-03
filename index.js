function filterVideos(category) {
    let cards = document.querySelectorAll(".card");
    let buttons = document.querySelectorAll(".filters button");

    buttons.forEach(btn =>btn.classList.remove("active"));

    event.target.classList.add("active");

    cards.forEach(card =>{
        if (category === "all" || card.dataset.category === category){
            card.style.display = "block";
        } else{
           card.style.display = "none"; 
        }
    });
}