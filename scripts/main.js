

document.addEventListener("DOMContentLoaded", function() {
    let pannelButtons = document.querySelectorAll(".pannel-button");
    console.log(pannelButtons);
    for (const button of pannelButtons) {
        console.log(button);
        let anchor = button.querySelector("a")
        let href = anchor.href;
        button.addEventListener("click", function() {
            window.location.href = href;
        })
    }
});