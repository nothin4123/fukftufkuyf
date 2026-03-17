document.addEventListener('DOMContentLoaded', function() {
    const searchBox = document.getElementById('searchBox');
    const filterDecade = document.getElementById('filterDecade');
    const timelineItems = document.querySelectorAll('.timeline-item');

    // Search functionality
    searchBox.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        filterTimeline(searchTerm, filterDecade.value);
    });

    // Filter by decade functionality
    filterDecade.addEventListener('change', function() {
        const decade = this.value;
        const searchTerm = searchBox.value.toLowerCase();
        filterTimeline(searchTerm, decade);
    });

    function filterTimeline(searchTerm, decade) {
        timelineItems.forEach(item => {
            const title = item.querySelector('h3').textContent.toLowerCase();
            const content = item.querySelector('p').textContent.toLowerCase();
            const itemDecade = item.dataset.decade;

            const matchesSearch = title.includes(searchTerm) || content.includes(searchTerm);
            const matchesDecade = !decade || itemDecade === decade;

            if (matchesSearch && matchesDecade) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });
    }

    // Smooth scroll on page load
    window.addEventListener('load', function() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    });
});