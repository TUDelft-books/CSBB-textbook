// Move the root toc element into the first chapter
document.addEventListener("DOMContentLoaded", () => {
    const rootList = document.querySelector(".bd-sidenav__home-link");
    const firstChapter = document.querySelector(".bd-toc-item > p.caption + ul");

    // Check if the root and the first chapter is found
    if (!rootList?.firstElementChild || !firstChapter) return;

    // Add the root to the first chapter
    firstChapter.prepend(rootList.firstElementChild);
    rootList.remove();
})