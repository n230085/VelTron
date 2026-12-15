function searchWatch() {
    let input = document.getElementById("searchBar").value.toLowerCase();
    let products= document.querySelectorAll(".card");
    products.forEach(function(product) {
        let name = product.querySelector("h3").innerText.toLowerCase();
        if(name.includes(input)){
            product.style.display="block";
        }
        else {
            product.style.display="none";
        }
    });
}