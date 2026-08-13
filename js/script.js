/* =================================
   BAGEECHA SARKAR
   WEBSITE JAVASCRIPT
================================= */


/* =================================
   MOBILE MENU
================================= */

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");


if (menuBtn && nav) {

    menuBtn.addEventListener("click", () => {

        nav.classList.toggle("active");

    });


    document.querySelectorAll(".nav a")
        .forEach(link => {

            link.addEventListener("click", () => {

                nav.classList.remove("active");

            });

        });

}


/* =================================
   GALLERY DATA
================================= */

const galleryData = [

    {
        image: "images/temple-entrance.jpg",
        caption: "मंदिर प्रवेश द्वार"
    },

    {
        image: "images/hanuman-darshan.jpg",
        caption: "हनुमान जी दर्शन"
    },

    {
        image: "images/temple-decoration.jpg",
        caption: "मंदिर सजावट"
    },

    {
        image: "images/temple-night.jpg",
        caption: "रात्रि दृश्य"
    },

    {
        image: "images/temple-main.jpg",
        caption: "मुख्य मंदिर"
    },

    {
        image: "images/temple-view.jpg",
        caption: "मंदिर परिसर"
    }

];


/* =================================
   LIGHTBOX ELEMENTS
================================= */

const lightbox =
    document.getElementById("lightbox");

const lightboxImage =
    document.getElementById("lightboxImage");

const lightboxCaption =
    document.getElementById("lightboxCaption");

const lightboxCounter =
    document.getElementById("lightboxCounter");

const lightboxClose =
    document.getElementById("lightboxClose");

const lightboxPrev =
    document.getElementById("lightboxPrev");

const lightboxNext =
    document.getElementById("lightboxNext");


let currentImage = 0;


/* =================================
   SHOW IMAGE
================================= */

function showImage(index) {

    if (!galleryData.length) {
        return;
    }


    if (index < 0) {

        index = galleryData.length - 1;

    }


    if (index >= galleryData.length) {

        index = 0;

    }


    currentImage = index;


    const item = galleryData[currentImage];


    lightboxImage.src = item.image;

    lightboxImage.alt = item.caption;

    lightboxCaption.textContent =
        item.caption;

    lightboxCounter.textContent =
        `${currentImage + 1} / ${galleryData.length}`;

}


/* =================================
   OPEN LIGHTBOX
================================= */

function openLightbox(index) {

    showImage(index);


    lightbox.classList.add("active");

    lightbox.setAttribute(
        "aria-hidden",
        "false"
    );


    document.body.classList.add(
        "lightbox-open"
    );

}


/* =================================
   CLOSE LIGHTBOX
================================= */

function closeLightbox() {

    lightbox.classList.remove("active");

    lightbox.setAttribute(
        "aria-hidden",
        "true"
    );


    document.body.classList.remove(
        "lightbox-open"
    );

}


/* =================================
   GALLERY CLICK
================================= */

document
    .querySelectorAll(".gallery-item")
    .forEach(item => {

        item.addEventListener(
            "click",
            () => {

                const index =
                    Number(
                        item.dataset.index
                    );

                openLightbox(index);

            }
        );

    });


/* =================================
   CLOSE BUTTON
================================= */

if (lightboxClose) {

    lightboxClose.addEventListener(
        "click",
        closeLightbox
    );

}


/* =================================
   PREVIOUS
================================= */

if (lightboxPrev) {

    lightboxPrev.addEventListener(
        "click",
        () => {

            showImage(
                currentImage - 1
            );

        }
    );

}


/* =================================
   NEXT
================================= */

if (lightboxNext) {

    lightboxNext.addEventListener(
        "click",
        () => {

            showImage(
                currentImage + 1
            );

        }
    );

}


/* =================================
   CLICK OUTSIDE IMAGE
================================= */

if (lightbox) {

    lightbox.addEventListener(
        "click",
        event => {

            if (
                event.target === lightbox
            ) {

                closeLightbox();

            }

        }
    );

}


/* =================================
   KEYBOARD CONTROLS
================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            !lightbox.classList.contains(
                "active"
            )
        ) {

            return;

        }


        if (event.key === "Escape") {

            closeLightbox();

        }


        if (event.key === "ArrowLeft") {

            showImage(
                currentImage - 1
            );

        }


        if (event.key === "ArrowRight") {

            showImage(
                currentImage + 1
            );

        }

    }
);


/* =================================
   TOUCH / SWIPE SUPPORT
================================= */

let touchStartX = 0;
let touchEndX = 0;


if (lightbox) {

    lightbox.addEventListener(
        "touchstart",
        event => {

            touchStartX =
                event.changedTouches[0].screenX;

        },
        { passive: true }
    );


    lightbox.addEventListener(
        "touchend",
        event => {

            touchEndX =
                event.changedTouches[0].screenX;


            handleSwipe();

        },
        { passive: true }
    );

}


function handleSwipe() {

    const distance =
        touchEndX - touchStartX;


    if (Math.abs(distance) < 50) {

        return;

    }


    if (distance > 0) {

        showImage(
            currentImage - 1
        );

    } else {

        showImage(
            currentImage + 1
        );

    }

}


/* =================================
   FINISHED
================================= */

console.log(
    "Bageecha Sarkar website loaded successfully."
);
