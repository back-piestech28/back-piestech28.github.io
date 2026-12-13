function getchannels() {
    let channeldb = [
        ["index4.html", "NULL"],
        ["index2.html#https://www.wwlp.com/watch-live/", "https://back-piestech28.github.io/digivision/ch1.png"],
        ["index2.html#https://localnow.com/channels/nbc-boston-news", "https://back-piestech28.github.io/digivision/ch2.png"],
        ["index2.html#https://www.newsnationnow.com/news-nation-live/", "https://back-piestech28.github.io/digivision/ch3.png"],
        ["index3.html#https://turnerlive.warnermediacdn.com/hls/live/2023168/tnteast/slate/VIDEO_0_3564000.m3u8", "https://back-piestech28.github.io/digivision/ch4.png"],
        ["index2.html#https://pluto.tv/us/watch/live-tv/18450/", "https://back-piestech28.github.io/digivision/ch5.png"],
        ["index2.html#https://tvnow247.top/watch/comedy-central/", "https://back-piestech28.github.io/digivision/ch6.png"],
        ["index3.html#cnas", "https://back-piestech28.github.io/digivision/ch7.png"],
        ["index3.html#https://a-cdn.herringnetwork.com/affiliate/awee/playlist.m3u8", "https://back-piestech28.github.io/digivision/ch8.png"],
        ["index2.html#https://www.stvr.sk/embed/live/1?embed_page_category=televizia%3Blive-1%3B&ima_enabled=1", "https://back-piestech28.github.io/digivision/ch9.png"],
        ["index2.html#https://www.stvr.sk/embed/live/2?embed_page_category=televizia%3Blive-2%3B&ima_enabled=1", "https://back-piestech28.github.io/digivision/ch10.png"],
        ["index2.html#https://media.joj.sk/embed/3Yz1gBQeKTs?autoplay=1", "https://back-piestech28.github.io/digivision/ch11.png"],
        ["index2.html#https://media.joj.sk/embed/DKZwKhUlV3i?autoplay=1", "https://back-piestech28.github.io/digivision/ch12.png"],
        ["index3.html#https://live.cdn.joj.sk/live/andromeda/joj_news-1080.m3u8", "https://back-piestech28.github.io/digivision/ch13.png"],
        ["index3.html#https://live.cdn.joj.sk/live/andromeda/jojko-1080.m3u8", "https://back-piestech28.github.io/digivision/ch14.png"],
        ["index2.html#https://media.cms.markiza.sk/embed/markiza-live?autoplay=any", "https://back-piestech28.github.io/digivision/ch15.png"],
        ["index2.html#https://media.cms.markiza.sk/embed/doma-live?autoplay=any", "https://back-piestech28.github.io/digivision/ch16.png"],
        ["index2.html#https://media.cms.markiza.sk/embed/dajto-live?autoplay=any", "https://back-piestech28.github.io/digivision/ch17.png"],
        ["index3.html#https://live.cdn.joj.sk/live/andromeda/cs_history-1080.m3u8", "https://back-piestech28.github.io/digivision/ch18.png"],
        ["index3.html#https://live.cdn.joj.sk/live/andromeda/cs_film-1080.m3u8", "https://back-piestech28.github.io/digivision/ch19.png"],
        ["index2.html#https://www.ta3.com/live", "https://back-piestech28.github.io/digivision/ch20.png"],
        ["index2.html#http://mov3.co/embednhk.html?nochat=1", "https://back-piestech28.github.io/digivision/ch21.png"],
        ["index3.html#https://media-tyo.hls.nhkworld.jp/hls/wp/live/master.m3u8", "https://back-piestech28.github.io/digivision/ch22.png"],
        ["index2.html#http://mov3.co/embedntv.html", "https://back-piestech28.github.io/digivision/ch23.png"],
        ["index2.html#http://mov3.co/embedtvasahi.html", "https://back-piestech28.github.io/digivision/ch24.png"],
        ["index2.html#http://mov3.co/embedtbs.html", "https://back-piestech28.github.io/digivision/ch25.png"],
        ["index2.html#http://mov3.co/embedtvtokyo.html", "https://back-piestech28.github.io/digivision/ch26.png"],
        ["index2.html#http://mov3.co/embedfujitv.html", "https://back-piestech28.github.io/digivision/ch27.png"],
        ["index2.html#https://ok.ru/videoembed/16817561345543", "https://back-piestech28.github.io/digivision/ch28.png"],
        ["index.html", "NULL"],
    ];
    const now = new Date;
    const hours = (now.getUTCHours() - 5 + 24) % 24
    let as = "index3.html#https://turnerlive.warnermediacdn.com/hls/live/2023183/aseast/noslate/VIDEO_1_5128000.m3u8"
    let cn = "index3.html#https://turnerlive.warnermediacdn.com/hls/live/2023160/tooneast/noslate/VIDEO_3_1928000.m3u8"
    if (hours >= 17) {
        channeldb[7][0] = as;
    }
    if (hours < 6) {
        channeldb[7][0] = as;
    }
    if (hours >= 6 && hours < 17) {
        channeldb[7][0] = cn;
    }
    return channeldb;
}

function getchinfo() {1
    let chinfodb = [
        ["Channel Name", "Channel Description"],
        ["WWLP", "Local news"],
        ["NBC 10", "New England News"],
        ["News Nation", "Non bias news 24/7"],
        ["TNT", "Movies TV shows and sports"],
        ["00s Replays", "2000s Movies"],
        ["Comedy Central", "Comedy Shows"],
        ["Cartoon Network", "Cartoons"],
        ["AWE", "World Telivision"],
        ["Jednotka", "Všeobecný obsah"],
        ["Dvojka", "Všeobecný a vzdelávací obsah"],
        ["JOJ", "Televízne programy a filmy"],
        ["JOJ Plus", "Americké televízne relácie"],
        ["JOJ 24", "Správy 24 hodín denne, 7 dní v týždni"],
        ["JOJKO", "Kreslené filmy"],
        ["Markíza", "Rodinný obsah"],
        ["Doma", "Televízne relácie pre ženy"],
        ["Dajto", "Televízne relácie pre mužov"],
        ["CS History", "Historický kanál"],
        ["CS Film", "Filmový kanál"],
        ["Ta3", "Správy 24 hodín denne, 7 dní v týždni"],
        ["NHK-G", "一般的なコンテンツ"],
        ["NHK-E", "教育コンテンツ"],
        ["NTV", "テレビ番組とニュース"],
        ["TV Asahi", "バラエティ番組"],
        ["TBS", "テレビ番組"],
        ["TV Tokyo", "テレビ番組とアニメ"],
        ["Fuji TV", "テレビ番組とアニメ"],
        ["Tokyo MX", "アニメ"],
        ["Channel Name", "Channel Description"],
    ];
    return chinfodb;
}

function getwebchannels() {
    let channeldb = [
        ["https://www.wwlp.com/watch-live/", "https://back-piestech28.github.io/digivision/ch1.png"],
        ["https://localnow.com/channels/nbc-boston-news", "https://back-piestech28.github.io/digivision/ch2.png"],
        ["https://www.newsnationnow.com/news-nation-live/", "https://back-piestech28.github.io/digivision/ch3.png"],
        ["index2.html#https://turnerlive.warnermediacdn.com/hls/live/2023168/tnteast/slate/VIDEO_0_3564000.m3u8", "https://back-piestech28.github.io/digivision/ch4.png"],
        ["https://pluto.tv/us/watch/live-tv/18450/", "https://back-piestech28.github.io/digivision/ch5.png"],
        ["index2.html#https://tvsen3.aynaott.com/5fUWDMxZ/index.m3u8", "https://back-piestech28.github.io/digivision/ch6.png"],
        ["index2.html#cnas", "https://back-piestech28.github.io/digivision/ch7.png"],
        ["index2.html#https://a-cdn.herringnetwork.com/affiliate/awee/playlist.m3u8", "https://back-piestech28.github.io/digivision/ch8.png"],
        ["https://www.stvr.sk/embed/live/1?embed_page_category=televizia%3Blive-1%3B&ima_enabled=1", "https://back-piestech28.github.io/digivision/ch9.png"],
        ["https://www.stvr.sk/embed/live/2?embed_page_category=televizia%3Blive-2%3B&ima_enabled=1", "https://back-piestech28.github.io/digivision/ch10.png"],
        ["https://media.joj.sk/embed/3Yz1gBQeKTs?autoplay=1", "https://back-piestech28.github.io/digivision/ch11.png"],
        ["https://media.joj.sk/embed/DKZwKhUlV3i?autoplay=1", "https://back-piestech28.github.io/digivision/ch12.png"],
        ["index2.html#https://live.cdn.joj.sk/live/andromeda/joj_news-1080.m3u8", "https://back-piestech28.github.io/digivision/ch13.png"],
        ["index2.html#https://live.cdn.joj.sk/live/andromeda/jojko-1080.m3u8", "https://back-piestech28.github.io/digivision/ch14.png"],
        ["https://media.cms.markiza.sk/embed/markiza-live?autoplay=any", "https://back-piestech28.github.io/digivision/ch15.png"],
        ["https://media.cms.markiza.sk/embed/doma-live?autoplay=any", "https://back-piestech28.github.io/digivision/ch16.png"],
        ["https://media.cms.markiza.sk/embed/dajto-live?autoplay=any", "https://back-piestech28.github.io/digivision/ch17.png"],
        ["index2.html#https://live.cdn.joj.sk/live/andromeda/cs_history-1080.m3u8", "https://back-piestech28.github.io/digivision/ch18.png"],
        ["index2.html#https://live.cdn.joj.sk/live/andromeda/cs_film-1080.m3u8", "https://back-piestech28.github.io/digivision/ch19.png"],
        ["https://www.ta3.com/live", "https://back-piestech28.github.io/digivision/ch20.png"],
        ["http://mov3.co/embednhk.html?nochat=1", "https://back-piestech28.github.io/digivision/ch21.png"],
        ["https://media-tyo.hls.nhkworld.jp/hls/wp/live/master.m3u8", "https://back-piestech28.github.io/digivision/ch22.png"],
        ["http://mov3.co/embedntv.html", "https://back-piestech28.github.io/digivision/ch23.png"],
        ["http://mov3.co/embedtvasahi.html", "https://back-piestech28.github.io/digivision/ch24.png"],
        ["http://mov3.co/embedtbs.html", "https://back-piestech28.github.io/digivision/ch25.png"],
        ["http://mov3.co/embedtvtokyo.html", "https://back-piestech28.github.io/digivision/ch26.png"],
        ["http://mov3.co/embedfujitv.html", "https://back-piestech28.github.io/digivision/ch27.png"],
        ["https://ok.ru/videoembed/16817561345543", "https://back-piestech28.github.io/digivision/ch28.png"],
    ];
    const now = new Date;
    const hours = (now.getUTCHours() - 5 + 24) % 24
    let as = "index2.html#https://turnerlive.warnermediacdn.com/hls/live/2023183/aseast/noslate/VIDEO_1_5128000.m3u8"
    let cn = "index2.html#https://turnerlive.warnermediacdn.com/hls/live/2023160/tooneast/noslate/VIDEO_3_1928000.m3u8"
    if (hours >= 17) {
        channeldb[6][0] = as;
    }
    if (hours < 6) {
        channeldb[6][0] = as;
    }
    if (hours >= 6 && hours < 17) {
        channeldb[6][0] = cn;
    }
    return channeldb;
}
