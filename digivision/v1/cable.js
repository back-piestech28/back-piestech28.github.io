function getchannels() {
    let channeldb = [
        ["index4.html", "NULL"],
        ["index2.html#https://www.wwlp.com/watch-live/", "https://back-piestech28.github.io/digivision/v1/ch1.png"],
        ["index2.html#https://localnow.com/channels/nbc-boston-news", "https://back-piestech28.github.io/digivision/v1/ch2.png"],
        ["index2.html#https://www.newsnationnow.com/news-nation-live/", "https://back-piestech28.github.io/digivision/v1/ch3.png"],
        ["index3.html#https://turnerlive.warnermediacdn.com/hls/live/2023168/tnteast/slate/VIDEO_0_3564000.m3u8", "https://back-piestech28.github.io/digivision/v1/ch4.png"],
        ["index2.html#https://pluto.tv/us/watch/live-tv/18450/", "https://back-piestech28.github.io/digivision/v1/ch5.png"],
        ["index2.html#https://tvnow247.top/watch/comedy-central/", "https://back-piestech28.github.io/digivision/v1/ch6.png"],
        ["index3.html#cnas", "https://back-piestech28.github.io/digivision/v1/ch7.png"],
        ["index3.html#https://a-cdn.herringnetwork.com/affiliate/awee/playlist.m3u8", "https://back-piestech28.github.io/digivision/v1/ch8.png"],
        ["index2.html#https://www.stvr.sk/embed/live/1?embed_page_category=televizia%3Blive-1%3B&ima_enabled=1", "https://back-piestech28.github.io/digivision/v1/ch9.png"],
        ["index2.html#https://www.stvr.sk/embed/live/2?embed_page_category=televizia%3Blive-2%3B&ima_enabled=1", "https://back-piestech28.github.io/digivision/v1/ch10.png"],
        ["index2.html#https://www.stvr.sk/embed/live/1?embed_page_category=televizia%3Blive-1%3B&ima_enabled=1", "https://back-piestech28.github.io/digivision/v1/ch11.png"],
        ["index2.html#https://www.stvr.sk/embed/live/15?embed_page_category=televizia%3Bsport%3B&ima_enabled=1", "https://back-piestech28.github.io/digivision/v1/ch12.png"],
        ["index2.html#https://media.joj.sk/embed/3Yz1gBQeKTs?autoplay=1", "https://back-piestech28.github.io/digivision/v1/ch13.png"],
        ["index2.html#https://media.joj.sk/embed/DKZwKhUlV3i?autoplay=1", "https://back-piestech28.github.io/digivision/v1/ch14.png"],
        ["index2.html#https://media.joj.sk/embed/3al7RoqzT3y?autoplay=1", "https://back-piestech28.github.io/digivision/v1/ch15.png"],
        ["index3.html#https://live.cdn.joj.sk/live/andromeda/joj_sport-1080.m3u8", "https://back-piestech28.github.io/digivision/v1/ch16.png"],
        ["index3.html#https://live.cdn.joj.sk/live/andromeda/joj_news-1080.m3u8", "https://back-piestech28.github.io/digivision/v1/ch17.png"],
        ["index3.html#https://live.cdn.joj.sk/live/andromeda/family-720.m3u8", "https://back-piestech28.github.io/digivision/v1/ch18.png"],
        ["index3.html#https://live.cdn.joj.sk/live/andromeda/cinema-720.m3u8", "https://back-piestech28.github.io/digivision/v1/ch19.png"],
        ["index3.html#https://live.cdn.joj.sk/live/andromeda/jojko-1080.m3u8", "https://back-piestech28.github.io/digivision/v1/ch20.png"],
        ["index2.html#https://media.cms.markiza.sk/embed/markiza-live?autoplay=any", "https://back-piestech28.github.io/digivision/v1/ch21.png"],
        ["index2.html#https://media.cms.markiza.sk/embed/doma-live?autoplay=any", "https://back-piestech28.github.io/digivision/v1/ch22.png"],
        ["index2.html#https://media.cms.markiza.sk/embed/dajto-live?autoplay=any", "https://back-piestech28.github.io/digivision/v1/ch23.png"],
        ["index2.html#https://media.cms.markiza.sk/embed/krimi-live?autoplay=any", "https://back-piestech28.github.io/digivision/v1/ch24.png"],
        ["index2.html#https://media.cms.markiza.sk/embed/klasik-live?autoplay=any", "https://back-piestech28.github.io/digivision/v1/ch25.png"],
        ["index2.html#https://media.cms.markiza.sk/embed/DsGMde5p69Z", "https://back-piestech28.github.io/digivision/v1/ch26.png"],
        ["index3.html#https://live.cdn.joj.sk/live/andromeda/cs_history-1080.m3u8", "https://back-piestech28.github.io/digivision/v1/ch27.png"],
        ["index3.html#https://live.cdn.joj.sk/live/andromeda/cs_film-1080.m3u8", "https://back-piestech28.github.io/digivision/v1/ch28.png"],
        ["index3.html#https://live.cdn.joj.sk/live/andromeda/cs_mystery-1080.m3u8", "https://back-piestech28.github.io/digivision/v1/ch29.png"],
        ["index2.html#https://www.ta3.com/live", "https://back-piestech28.github.io/digivision/v1/ch30.png"],
        ["index.html", "NULL"],
    ];
    const now = new Date;
    const hours = (now.getUTCHours() - 5 + 24) % 24
    let as = "index3.html#https://turnerlive.warnermediacdn.com/hls/live/2023183/aseast/noslate/VIDEO_1_5128000.m3u8"
    let asbanner = "https://back-piestech28.github.io/digivision/v1/ch7_alt.png"
    let cn = "index3.html#https://turnerlive.warnermediacdn.com/hls/live/2023160/tooneast/noslate/VIDEO_3_1928000.m3u8"
    let cnbanner = "https://back-piestech28.github.io/digivision/v1/ch7.png"
    if (hours >= 17) {
        channeldb[7][0] = as;
        channeldb[7][1] = asbanner;
    }
    if (hours < 6) {
        channeldb[7][0] = as;
        channeldb[7][1] = asbanner;
    }
    if (hours >= 6 && hours < 17) {
        channeldb[7][0] = cn;
        channeldb[7][1] = cnbanner;
    }
    return channeldb;
}

function getchinfo() {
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
        [":24", "Správy 24 hodín denne, 7 dní v týždni"],
        [":ŠPORT", "Šport 24 hodín denne, 7 dní v týždni"],
        ["JOJ", "Televízne programy a filmy"],
        ["JOJ Plus", "Americké televízne relácie"],
        ["JOJ WAU", "Prémiový televízny kanál"],
        ["JOJ SPORT", "Šport 24 hodín denne, 7 dní v týždni"],
        ["JOJ 24", "Správy 24 hodín denne, 7 dní v týždni"],
        ["JOJ Family", "Rodinné relácie a filmy"],
        ["JOJ Cinema", "Filmy"],
        ["JOJKO", "Kreslené filmy"],
        ["Markíza", "Rodinný obsah"],
        ["Doma", "Televízne relácie pre ženy"],
        ["Dajto", "Televízne relácie pre mužov"],
        ["Krimi", "Kriminálne seriály"],
        ["Klasik", "Klasické televízne relácie"],
        ["TN Live", "Správy 24 hodín denne, 7 dní v týždni"],
        ["CS History", "Historický kanál"],
        ["CS Film", "Filmový kanál"],
        ["CS Mystery", "Mysteriózne filmy"],
        ["Ta3", "Správy 24 hodín denne, 7 dní v týždni"],
        ["Channel Name", "Channel Description"],
    ];
    const now = new Date;
    const hours = (now.getUTCHours() - 5 + 24) % 24
    let asname = "Adult Swim"
    let asinfo = "Adult Cartoons"
    let cnname = "Cartoon Network"
    let cninfo = "Children Cartoons"
    if (hours >= 17) {
        chinfodb[7][0] = asname;
        chinfodb[7][1] = asinfo;
    }
    if (hours < 6) {
        chinfodb[7][0] = asname;
        chinfodb[7][1] = asinfo;
    }
    if (hours >= 6 && hours < 17) {
        chinfodb[7][0] = cnname;
        chinfodb[7][1] = cninfo;
    }
    return chinfodb;
}

function getwebchannels() {
    let channeldb = [
        ["https://www.wwlp.com/watch-live/", "https://back-piestech28.github.io/digivision/v1/ch1.png"],
        ["https://localnow.com/channels/nbc-boston-news", "https://back-piestech28.github.io/digivision/v1/ch2.png"],
        ["https://www.newsnationnow.com/news-nation-live/", "https://back-piestech28.github.io/digivision/v1/ch3.png"],
        ["index2.html#https://turnerlive.warnermediacdn.com/hls/live/2023168/tnteast/slate/VIDEO_0_3564000.m3u8", "https://back-piestech28.github.io/digivision/v1/ch4.png"],
        ["https://pluto.tv/us/watch/live-tv/18450/", "https://back-piestech28.github.io/digivision/v1/ch5.png"],
        ["https://tvnow247.top/watch/comedy-central/", "https://back-piestech28.github.io/digivision/v1/ch6.png"],
        ["index2.html#cnas", "https://back-piestech28.github.io/digivision/v1/ch7.png"],
        ["index2.html#https://a-cdn.herringnetwork.com/affiliate/awee/playlist.m3u8", "https://back-piestech28.github.io/digivision/v1/ch8.png"],
        ["https://www.stvr.sk/embed/live/1?embed_page_category=televizia%3Blive-1%3B&ima_enabled=1", "https://back-piestech28.github.io/digivision/v1/ch9.png"],
        ["https://www.stvr.sk/embed/live/2?embed_page_category=televizia%3Blive-2%3B&ima_enabled=1", "https://back-piestech28.github.io/digivision/v1/ch10.png"],
        ["https://www.stvr.sk/embed/live/1?embed_page_category=televizia%3Blive-1%3B&ima_enabled=1", "https://back-piestech28.github.io/digivision/v1/ch11.png"],
        ["https://www.stvr.sk/embed/live/15?embed_page_category=televizia%3Bsport%3B&ima_enabled=1", "https://back-piestech28.github.io/digivision/v1/ch12.png"],
        ["https://media.joj.sk/embed/3Yz1gBQeKTs?autoplay=1", "https://back-piestech28.github.io/digivision/v1/ch13.png"],
        ["https://media.joj.sk/embed/DKZwKhUlV3i?autoplay=1", "https://back-piestech28.github.io/digivision/v1/ch14.png"],
        ["https://media.joj.sk/embed/3al7RoqzT3y?autoplay=1", "https://back-piestech28.github.io/digivision/v1/ch15.png"],
        ["index2.html#https://live.cdn.joj.sk/live/andromeda/joj_sport-1080.m3u8", "https://back-piestech28.github.io/digivision/v1/ch16.png"],
        ["index2.html#https://live.cdn.joj.sk/live/andromeda/joj_news-1080.m3u8", "https://back-piestech28.github.io/digivision/v1/ch17.png"],
        ["index2.html#https://live.cdn.joj.sk/live/andromeda/family-720.m3u8", "https://back-piestech28.github.io/digivision/v1/ch18.png"],
        ["index2.html#https://live.cdn.joj.sk/live/andromeda/cinema-720.m3u8", "https://back-piestech28.github.io/digivision/v1/ch19.png"],
        ["index2.html#https://live.cdn.joj.sk/live/andromeda/jojko-1080.m3u8", "https://back-piestech28.github.io/digivision/v1/ch20.png"],
        ["https://media.cms.markiza.sk/embed/markiza-live?autoplay=any", "https://back-piestech28.github.io/digivision/v1/ch21.png"],
        ["https://media.cms.markiza.sk/embed/doma-live?autoplay=any", "https://back-piestech28.github.io/digivision/v1/ch22.png"],
        ["https://media.cms.markiza.sk/embed/dajto-live?autoplay=any", "https://back-piestech28.github.io/digivision/v1/ch23.png"],
        ["https://media.cms.markiza.sk/embed/krimi-live?autoplay=any", "https://back-piestech28.github.io/digivision/v1/ch24.png"],
        ["https://media.cms.markiza.sk/embed/klasik-live?autoplay=any", "https://back-piestech28.github.io/digivision/v1/ch25.png"],
        ["https://media.cms.markiza.sk/embed/DsGMde5p69Z", "https://back-piestech28.github.io/digivision/v1/ch26.png"],
        ["index2.html#https://live.cdn.joj.sk/live/andromeda/cs_history-1080.m3u8", "https://back-piestech28.github.io/digivision/v1/ch27.png"],
        ["index2.html#https://live.cdn.joj.sk/live/andromeda/cs_film-1080.m3u8", "https://back-piestech28.github.io/digivision/v1/ch28.png"],
        ["index2.html#https://live.cdn.joj.sk/live/andromeda/cs_mystery-1080.m3u8", "https://back-piestech28.github.io/digivision/v1/ch29.png"],
        ["https://www.ta3.com/live", "https://back-piestech28.github.io/digivision/v1/ch30.png"],
    ];
    const now = new Date;
    const hours = (now.getUTCHours() - 5 + 24) % 24
    let as = "index2.html#https://turnerlive.warnermediacdn.com/hls/live/2023183/aseast/noslate/VIDEO_1_5128000.m3u8"
    let asbanner = "https://back-piestech28.github.io/digivision/v1/ch7_alt.png"
    let cn = "index2.html#https://turnerlive.warnermediacdn.com/hls/live/2023160/tooneast/noslate/VIDEO_3_1928000.m3u8"
    let cnbanner = "https://back-piestech28.github.io/digivision/v1/ch7.png"
    if (hours >= 17) {
        channeldb[6][0] = as;
        channeldb[6][1] = asbanner;
    }
    if (hours < 6) {
        channeldb[6][0] = as;
        channeldb[6][1] = asbanner;
    }
    if (hours >= 6 && hours < 17) {
        channeldb[6][0] = cn;
        channeldb[6][1] = cnbanner;
    }
    return channeldb;
}