
// Navbar scroll effect
const navbar = document.getElementById("navbar")
let lastScroll = 0

window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset

    if (currentScroll > 50) {
        navbar.classList.add("scrolled")
    } else {
        navbar.classList.remove("scrolled")
    }

    lastScroll = currentScroll
})

// Mobile menu toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn")
const mobileMenu = document.getElementById("mobileMenu")

mobileMenuBtn.addEventListener("click", () => {
    mobileMenuBtn.classList.toggle("active")
    mobileMenu.classList.toggle("active")
})

// Close mobile menu when clicking a link
const mobileLinks = document.querySelectorAll(".mobile-link")
mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
        mobileMenuBtn.classList.remove("active")
        mobileMenu.classList.remove("active")
    })
})

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault()
        const target = document.querySelector(this.getAttribute("href"))

        if (target) {
            const offsetTop = target.offsetTop - 80 // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: "smooth",
            })
        }
    })
})

// Scroll reveal animations
const animateOnScroll = () => {
    const elements = document.querySelectorAll(".animate-on-scroll")

    elements.forEach((element) => {
        const rect = element.getBoundingClientRect()
        const isVisible = rect.top < window.innerHeight - 100

        if (isVisible) {
            element.classList.add("visible")
        }
    })
}

// Run on scroll
window.addEventListener("scroll", animateOnScroll)

// Run on load
window.addEventListener("load", animateOnScroll)

// Form submission handling
const contactForm = document.getElementById("contactForm")

contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    // Get form data
    const formData = new FormData(contactForm)
    const data = {
        name: formData.get("name"),
        email: formData.get("email"),
        subject: formData.get("subject"),
        message: formData.get("message"),
    }

    // Log form data (in a real application, you would send this to a server)
    console.log("Form submitted:", data)

    // Show success message (you can replace this with a better UI notification)
    alert("Thank you for your message! We will get back to you soon.")

    // Reset form
    contactForm.reset()
})

// Add hover effect to collection cards
const collectionCards = document.querySelectorAll(".collection-card")
collectionCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
        this.style.transform = "translateY(-10px)"
    })

    card.addEventListener("mouseleave", function () {
        this.style.transform = "translateY(0)"
    })
})

// Parallax effect for hero section (subtle)
window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset
    const heroContent = document.querySelector(".hero-content")

    if (heroContent && scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`
        heroContent.style.opacity = 1 - scrolled / window.innerHeight
    }
})
