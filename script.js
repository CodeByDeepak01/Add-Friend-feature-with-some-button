var istatus = document.querySelector("h5");
var btn = document.querySelector("#add");
var check = 0;

btn.addEventListener("click", function() {
    if(check === 0) {
        istatus.textContent = "Friends";
        istatus.style.color = "green";
        btn.textContent = "Remove Friend";
        btn.style.backgroundColor = "grey";
        check = 1;
    } else {
        istatus.textContent = "Stranger";
        istatus.style.color = "red";
        btn.textContent = "Add Friend";
        btn.style.backgroundColor = "cadetblue";
        check = 0;
    }
});

