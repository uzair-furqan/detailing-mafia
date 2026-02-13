

document.addEventListener("DOMContentLoaded", function() {
    const slider = document.querySelector(".slider");
    const handle = document.querySelector(".slider-handle");
    const after = document.querySelector(".after");

    slider.addEventListener("mousemove", (e) => {
        let rect = slider.getBoundingClientRect();
        let x = e.clientX - rect.left;
        let widthPercentage = (x / rect.width) * 100;
        
        if (widthPercentage > 0 && widthPercentage < 100) {
            after.style.width = `${widthPercentage}%`;
            handle.style.left = `${widthPercentage}%`;
        }
    });
});


//------------------------------------------------------------------------------------------------------------//
