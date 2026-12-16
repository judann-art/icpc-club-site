let btn=document.querySelectorAll("button")
let cards=document.querySelectorAll(".platform")

btn.forEach(function(button){
    button.addEventListener("click",function(event){
        let platform=button.dataset.platform;
        for(let i=0;i<cards.length;i++){
            if(platform === "All" || cards[i].dataset.platform === platform){
                cards[i].style.display = "block";
            }
            else{
                cards[i].style.display = "none";
            }
        }
    })
})