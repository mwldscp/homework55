const listItem = document.querySelectorAll(".list-item");
const filterBtn = document.querySelectorAll(".filter-btn");


filterBtn.forEach(btn => {
    btn.addEventListener('click', filterProducts);
});

function filterProducts(event){

    listItem.forEach(item =>{

        if(item.classList[1] !== event.target.classList[1] && !event.target.classList.contains('all')){
                item.style.display = "none";
            }else{
                 item.style.display = "list-item";
            }

        })   
}