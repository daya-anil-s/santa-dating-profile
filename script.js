
const button = document.getElementById("revealBtn");
const profile = document.getElementById("profile");

button.addEventListener("click", function () {

    if (profile.style.display === "block") {
        profile.style.display = "none";
        button.textContent = "VIEW HIS PROFILE ↗";
    } else {
        profile.style.display = "block";
        button.textContent = "HIDE PROFILE ↑";
    }

});
