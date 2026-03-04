export function fadein(node: HTMLElement, { delay = 0, duration = 700 } = {}) {
    // Initial state setup via inline styles. Tailwind won't be used for the transition to avoid conflicts,
    // but we can use Tailwind classes if configured properly. Let's use pure inline styles for robustness.
    node.style.opacity = '0';
    node.style.transform = 'translateY(30px)';
    node.style.transition = `opacity ${duration}ms cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`;
    node.style.willChange = 'opacity, transform';

    let observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    node.style.opacity = '1';
                    node.style.transform = 'translateY(0)';
                    observer.unobserve(node);
                }
            });
        },
        {
            threshold: 0.1, // Trigger when 10% of the element is visible
            rootMargin: '0px 0px -50px 0px', // Trigger a bit before it reaches the viewport
        }
    );

    // Use requestAnimationFrame to ensure the initial styles are applied before observing, 
    // preventing a flash of visible content.
    requestAnimationFrame(() => {
        observer.observe(node);
    });

    return {
        destroy() {
            if (observer) {
                observer.disconnect();
            }
        }
    };
}
