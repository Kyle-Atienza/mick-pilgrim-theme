export default function revealCards() {
    if (!("IntersectionObserver" in window)) {
        return;
    }

    const cards = document.querySelectorAll(
        ".feature-posts-item, .review-post, .about-me__content > *, .about-me__image",
    );

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15,
            rootMargin: "0px 0px -32px 0px",
        },
    );

    cards.forEach((card) => {
        card.classList.add("will-reveal");
        observer.observe(card);
    });
}
