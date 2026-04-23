const content = {
    cody: [
        { title: "New Jeans: Nova Coreografia Viral", category: "K-Pop", img: "https://images.unsplash.com/photo-1514525253361-bee8718a74a7?w=500" },
        { title: "Tutorial: Transições no After Effects", category: "Edição de Vídeo", img: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=500" },
        { title: "Top 10 Hits Pop do Mês", category: "Playlist", img: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=500" },
        { title: "Encontro de Fãs: BTS Army", category: "Fã-Clube", img: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=500" }
    ],
    pix: [
        { title: "Review: Final Fantasy VII Rebirth", category: "Games", img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500" },
        { title: "Lançamentos de Anime na Temporada de Outono", category: "Anime", img: "https://images.unsplash.com/photo-1578632292335-df3abbb0d586?w=500" },
        { title: "Teoria: O final do mangá de One Piece", category: "Mangá", img: "https://images.unsplash.com/photo-1613333151423-937207455d31?w=500" },
        { title: "Servidor Discord: Comunidade Geek Brasil", category: "Chat/Social", img: "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=500" }
    ]
};

function renderFeed(user) {
    const container = document.getElementById('feed-container');
    container.innerHTML = '';

    content[user].forEach(item => {
        const card = `
            <div class="card">
                <img src="${item.img}" alt="${item.title}">
                <div class="card-content">
                    <span class="tag">#${item.category}</span>
                    <h3>${item.title}</h3>
                </div>
            </div>
        `;
        container.innerHTML += card;
    });
}

function switchProfile(user) {
    // Atualiza botões
    document.querySelectorAll('.user-selector button').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`btn-${user}`).classList.add('active');

    // Troca o tema visual
    if (user === 'pix') {
        document.body.classList.add('pix-theme');
    } else {
        document.body.classList.remove('pix-theme');
    }

    renderFeed(user);
}

// Inicializa com o feed do Cody
renderFeed('cody');