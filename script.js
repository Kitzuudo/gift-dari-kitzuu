document.addEventListener("DOMContentLoaded", () => {

    const openBtn =
        document.querySelector(".open-btn");

    const introContainer =
        document.querySelector(".intro-container");

    openBtn.addEventListener("click", (e) => {

        e.preventDefault();

        // efek zoom + fade

        introContainer.style.transition =
            "all 1s ease";

        introContainer.style.opacity =
            "0";

        introContainer.style.transform =
            "scale(1.1)";

        // pindah halaman

        setTimeout(() => {

            window.location.href =
                "home.html";

        }, 1000);

    });

});