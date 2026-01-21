const searchInput = document.getElementById("search");
const items = document.querySelectorAll(".item");

searchInput.addEventListener("input", () => {
    const searchValue = searchInput.value.toLowerCase();

    items.forEach(item => {
        const title = item
            .querySelector(".item-title")
            .textContent
            .toLowerCase();

        if (title.includes(searchValue)) {
            item.style.display = "flex";
        } else {
            item.style.display = "none";
        }
    });
});
