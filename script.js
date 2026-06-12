let postsData = [];

function loadData() {
    const saved = localStorage.getItem('indiebite_checkin');
    if (saved) {
        postsData = JSON.parse(saved);
    } else {
        postsData = [];
    }
    renderFeed();
}
let postsData = [];

function loadData() {
    const saved = localStorage.getItem('indiebite_checkin');
    if (saved) {
        postsData = JSON.parse(saved);
    } else {
        postsData = [];
    }
    renderFeed();
}

function saveData() {
    localStorage.setItem('indiebite_checkin', JSON.stringify(postsData));
}

function renderFeed() {
    const feedDiv = document.getElementById('feed');
    if (!feedDiv) return;

    feedDiv.innerHTML = '';

    for (let i = postsData.length - 1; i >= 0; i--) {
        const post = postsData[i];

        const card = document.createElement('div');
        card.className = 'post-card';

        card.innerHTML = `
            <div>${post.title}</div>
            <button onclick="toggleLike(${post.id})">❤️ ${post.likes || 0}</button>
        `;

        feedDiv.appendChild(card);
    }
}
