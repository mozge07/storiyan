let arr = [
    {
        dp: "https://i.pravatar.cc/150?img=1",
        story: "https://picsum.photos/300/500?random=1"
    },
    {
        dp: "https://i.pravatar.cc/150?img=2",
        story: "https://picsum.photos/300/500?random=2"
    },
    {
        dp: "https://i.pravatar.cc/150?img=3",
        story: "https://picsum.photos/300/500?random=3"
    },
    {
        dp: "https://i.pravatar.cc/150?img=4",
        story: "https://picsum.photos/300/500?random=4"
    },
    {
        dp: "https://i.pravatar.cc/150?img=5",
        story: "https://picsum.photos/300/500?random=5"
    }
];


let storiyan = document.querySelector(".storiyan")
let fullscreen = document.querySelector("#full-screen")
let counter = ""
arr.forEach(function (elems, idx) {
    counter += `<div id="story">
                    <img id = "${idx}" src="${elems.dp}" alt="">
                </div>`

})

storiyan.innerHTML = counter

storiyan.addEventListener("click", function (dets) {
    fullscreen.style.display = "block"
    fullscreen.style.backgroundImage = `url(${arr[dets.target.id].story})`

    setTimeout(function () {
        fullscreen.style.display = "none"
    }, 3000)
})