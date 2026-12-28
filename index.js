const SampleList = [
    { title: 'Anime Title 1', format: 'TV', episodes: 12, coverImage: { color: "#3B4268"}},
    { title: 'Anime Title 1', format: 'TV', episodes: 12, coverImage: { color: "#5A3E52"}},
    { title: 'Anime Title 1', format: 'TV', episodes: 12, coverImage: { color: "#2F5A58"}},
    { title: 'Anime Title 1', format: 'TV', episodes: 12, coverImage: { color: "#3B4268"}}
];

const watchingGrid = $("#watching-container");

SampleList.forEach( (anime) => {
    const card = $(`
        <article class="anime-card">
            <div class="card-cover"></div>
            <h3 class="card-title"></h3>
            <p class="card-meta"></p>
            <div class="progress">
                <div class="progress-fill"></div>
            </div>
            <p class="card-progress"></p>
            <button class="addOneEpisode">+1 EP</button>        
        </article>
    `);
    
    card.find(".card-cover").css("background-color", anime.coverImage.color);
    card.find(".card-title").text(anime.title);
    card.find(".card-meta").text(`${anime.format}, ${anime.episodes} eps`);

    watchingGrid.append(card);
});