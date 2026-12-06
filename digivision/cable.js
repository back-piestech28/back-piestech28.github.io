function getchannels() {
    let channeldb = [
        ["index4.html", "NULL"],
        ["index3.html#https://pbs.lls.cdn.pbs.org/est/index.m3u8", "https://backend-piestech28.github.io/digivision/ch1.png"],
        ["index2.html#https://www.wwlp.com/watch-live/", "https://backend-piestech28.github.io/digivision/ch2.png"],
        ["index2.html#https://www.newsnationnow.com/news-nation-live/", "https://backend-piestech28.github.io/digivision/ch3.png"],
        ["index2.html#https://v2.weatherscan.net/", "https://backend-piestech28.github.io/digivision/ch4.png"],
        ["index2.html#https://tvnow247.top/embed/e-entertainment-television", "https://backend-piestech28.github.io/digivision/ch5.png"],
        ["index3.html#https://turnerlive.warnermediacdn.com/hls/live/2023168/tnteast/slate/VIDEO_0_3564000.m3u8", "https://backend-piestech28.github.io/digivision/ch6.png"],
        ["index3.html#https://turnerlive.warnermediacdn.com/hls/live/2023160/tooneast/noslate/VIDEO_3_1928000.m3u8", "https://back-piestech28.github.io/digivision/ch7.png"],
        ["index3.html#https://media-tyo.hls.nhkworld.jp/hls/w/live/master.m3u8", "https://backend-piestech28.github.io/digivision/ch8.png"],
        ["index2.html#https://vod.tvp.pl/live,1/tvp-1,399697", "https://backend-piestech28.github.io/digivision/ch9.png"],
        ["index2.html#https://vod.tvp.pl/live,1/tvp-2,399698", "https://backend-piestech28.github.io/digivision/ch10.png"],
        ["index2.html#https://www.tvp.info/ogladaj-na-zywo", "https://backend-piestech28.github.io/digivision/ch11.png"],
        ["index2.html#https://vod.tvp.pl/live,1/tvp-sport,399702", "https://backend-piestech28.github.io/digivision/ch12.png"],
        ["index2.html#https://player.pl/live/tvn-hd,1908473", "https://backend-piestech28.github.io/digivision/ch13.png"],
        ["index2.html#https://player.pl/live/polsat,11046756", "https://backend-piestech28.github.io/digivision/ch14.png"],
        ["index2.html#https://tvivu.com/watch/polsat-news", "https://backend-piestech28.github.io/digivision/ch15.png"],
        ["index2.html#https://player.pl/live/tv-4,11046757", "https://backend-piestech28.github.io/digivision/ch16.png"],
        ["index2.html#https://player.pl/live/tv-puls,9353728", "https://backend-piestech28.github.io/digivision/ch17.png"],
        ["index3.html#https://stream.4fun.tv:8888/hls/4f.m3u8", "https://backend-piestech28.github.io/digivision/ch18.png"],
        ["index.html", "NULL"],
    ];
    const now = new Date;
    const hours = (now.getUTCHours() - 5 + 24) % 24
    let as = "index3.html#https://turnerlive.warnermediacdn.com/hls/live/2023183/aseast/noslate/VIDEO_1_5128000.m3u8"
    let cn = "index3.html#https://turnerlive.warnermediacdn.com/hls/live/2023160/tooneast/noslate/VIDEO_3_1928000.m3u8"
    let asbanner = "https://back-piestech28.github.io/digivision/ch7_alt.png"
    let cnbanner = "https://back-piestech28.github.io/digivision/ch7.png"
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
        ["PBS", "General Content"],
        ["WWLP", "Local news"],
        ["News Nation", "Non bias news 24/7"],
        ["Weather Scan", "Weather info 24/7"],
        ["Comedy Central", "Comedy Shows"],
        ["TNT", "Movies TV shows and sports"],
        ["Cartoon Network", "Cartoons"],
        ["NHK World", "Content about Japan in English. 日本に関する英語のコンテンツ。"],
        ["TVP1", "Treść ogólna"],
        ["TVP2", "Programy rozrywkowe"],
        ["TVP Info", "Wiadomości 24/7"],
        ["TVP Sports", "Treści sportowe"],
        ["TVN", "Seriale i filmy"],
        ["Polsat", "Seriale, programy rozrywkowe, i filmy"],
        ["Polsat News", "Wiadomości 24/7"],
        ["TV4", "Seriale i filmy"],
        ["TV Pulse", "programy rozrywkowe i filmy"],
        ["4FUN", "Teledyski"],
        ["Channel Name", "Channel Description"],
    ];
    const now = new Date;
    const hours = (now.getUTCHours() - 5 + 24) % 24
    let as = "Adult Swim"
    let cn = "Cartoon Network"
    if (hours >= 17) {
        chinfodb[7][0] = as;
    }
    if (hours < 6) {
        chinfodb[7][0] = as;
    }
    if (hours >= 6 && hours < 17) {
        chinfodb[7][0] = cn;
    }
    return chinfodb;
}

function getwebchannels() {
    let channeldb = [
        ["https://pbs.lls.cdn.pbs.org/est/index.m3u8", "https://backend-piestech28.github.io/digivision/ch1.png"],
        ["https://www.wwlp.com/watch-live/", "https://backend-piestech28.github.io/digivision/ch2.png"],
        ["https://www.newsnationnow.com/news-nation-live/", "https://backend-piestech28.github.io/digivision/ch3.png"],
        ["https://v2.weatherscan.net/", "https://backend-piestech28.github.io/digivision/ch4.png"],
        ["https://tvnow247.top/embed/e-entertainment-television", "https://backend-piestech28.github.io/digivision/ch5.png"],
        ["https://turnerlive.warnermediacdn.com/hls/live/2023168/tnteast/slate/VIDEO_0_3564000.m3u8", "https://backend-piestech28.github.io/digivision/ch6.png"],
        ["index2.html#https://turnerlive.warnermediacdn.com/hls/live/2023160/tooneast/noslate/VIDEO_3_1928000.m3u8", "https://back-piestech28.github.io/digivision/ch7.png"],
        ["https://media-tyo.hls.nhkworld.jp/hls/w/live/master.m3u8", "https://backend-piestech28.github.io/digivision/ch8.png"],
        ["https://vod.tvp.pl/live,1/tvp-1,399697", "https://backend-piestech28.github.io/digivision/ch9.png"],
        ["https://vod.tvp.pl/live,1/tvp-2,399698", "https://backend-piestech28.github.io/digivision/ch10.png"],
        ["https://www.tvp.info/ogladaj-na-zywo", "https://backend-piestech28.github.io/digivision/ch11.png"],
        ["https://vod.tvp.pl/live,1/tvp-sport,399702", "https://backend-piestech28.github.io/digivision/ch12.png"],
        ["https://player.pl/live/tvn-hd,1908473", "https://backend-piestech28.github.io/digivision/ch13.png"],
        ["https://player.pl/live/polsat,11046756", "https://backend-piestech28.github.io/digivision/ch14.png"],
        ["https://tvivu.com/watch/polsat-news", "https://backend-piestech28.github.io/digivision/ch15.png"],
        ["https://player.pl/live/tv-4,11046757", "https://backend-piestech28.github.io/digivision/ch16.png"],
        ["https://player.pl/live/tv-puls,9353728", "https://backend-piestech28.github.io/digivision/ch17.png"],
        ["https://stream.4fun.tv:8888/hls/4f.m3u8", "https://backend-piestech28.github.io/digivision/ch18.png"],
    ];
    const now = new Date;
    const hours = (now.getUTCHours() - 5 + 24) % 24
    let as = "index3.html#https://turnerlive.warnermediacdn.com/hls/live/2023183/aseast/noslate/VIDEO_1_5128000.m3u8"
    let cn = "index3.html#https://turnerlive.warnermediacdn.com/hls/live/2023160/tooneast/noslate/VIDEO_3_1928000.m3u8"
    let asbanner = "https://back-piestech28.github.io/digivision/ch7_alt.png"
    let cnbanner = "https://back-piestech28.github.io/digivision/ch7.png"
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
