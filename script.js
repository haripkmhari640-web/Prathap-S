// Example: Simple console log to confirm JS is linked
console.log("Script loaded!");

// Example: Add a class to the header when scrolling down (for styling effects)
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) { // If scrolled more than 50px
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});