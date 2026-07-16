const menuBtn = document.getElementById("menu-btn");

menuBtn.addEventListener("click", () => {

    if (menuBtn.textContent === "☰") {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }

});


const menu = document.getElementById("menu");

menuBtn.addEventListener("click", function (e) {

    e.stopPropagation();

    menu.classList.toggle("open");

    if (menu.classList.contains("open")) {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }

});

document.addEventListener("click", function (e) {

    if (!menu.contains(e.target) && e.target !== menuBtn) {

        menu.classList.remove("open");
        menuBtn.textContent = "☰";

    }

});


window.addEventListener("load", () => {

    const loading = document.getElementById("loading");

    // 3秒後にローディング画面を消す
    setTimeout(() => {

        loading.style.opacity = "0";

        // フェードアウトが終わったら削除
        setTimeout(() => {
            loading.style.display = "none";
        }, 800);

    }, 2000);

});