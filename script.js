console.log("Amazon Clone JS Connected");

let backToTop = document.getElementById("backToTop");

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

let boxes = document.querySelectorAll(".box");

boxes.forEach(function(box){
    box.addEventListener("click", function(){
        alert("Product clicked!");
    });
});

let searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keypress", function(event){

    if(event.key === "Enter"){
        alert("Searching for: " + searchInput.value);
    }

});

