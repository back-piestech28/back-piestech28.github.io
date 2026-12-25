function getchannels() {
    let channeldb = [
        ["index4.html", "NULL"],
        ["index2.html#https://www.wwlp.com/watch-live/", "https://back-piestech28.github.io/digivision/v2/ch1.png"],
        ["index2.html#https://localnow.com/channels/nbc-boston-news", "https://back-piestech28.github.io/digivision/v2/ch2.png"],
        ["index2.html#https://www.newsnationnow.com/news-nation-live/", "https://back-piestech28.github.io/digivision/v2/ch3.png"],
        ["index3.html#https://turnerlive.warnermediacdn.com/hls/live/2023168/tnteast/slate/VIDEO_0_3564000.m3u8", "https://back-piestech28.github.io/digivision/v2/ch4.png"],
        ["index2.html#https://tvnow247.top/watch/freeform/", "https://back-piestech28.github.io/digivision/v2/ch5.png"],
        ["index2.html#https://tvnow247.top/watch/comedy-central/", "https://back-piestech28.github.io/digivision/v2/ch6.png"],
        ["index3.html#cnas", "https://back-piestech28.github.io/digivision/v2/ch7.png"],
        ["index3.html#https://media-osa.hls.nhkworld.jp/hls/w/live/master.m3u8", "https://back-piestech28.github.io/digivision/v2/ch8.png"],
        ["index2.html#https://vod.tvp.pl/live,1/tvp-1,399697", "https://back-piestech28.github.io/digivision/v2/ch9.png"],
        ["index2.html#https://vod.tvp.pl/live,1/tvp-2,399698", "https://back-piestech28.github.io/digivision/v2/ch10.png"],
        ["index2.html#https://www.tvp.info/ogladaj-na-zywo", "https://back-piestech28.github.io/digivision/v2/ch11.png"],
        ["index2.html#https://vod.tvp.pl/live,1/tvp-sport,399702", "https://back-piestech28.github.io/digivision/v2/ch12.png"],
        ["index2.html#https://player.pl/live/tvn-hd,1908473", "https://back-piestech28.github.io/digivision/v2/ch13.png"],
        ["index2.html#https://player.pl/live/polsat,11046756", "https://back-piestech28.github.io/digivision/v2/ch14.png"],
        ["index2.html#https://tvivu.com/watch/polsat-news", "https://back-piestech28.github.io/digivision/v2/ch15.png"],
        ["index2.html#https://player.pl/live/tv-4,11046757", "https://back-piestech28.github.io/digivision/v2/ch16.png"],
        ["index2.html#https://player.pl/live/tv-puls,9353728", "https://back-piestech28.github.io/digivision/v2/ch17.png"],
        ["index3.html#https://stream.4fun.tv:8888/hls/4f.m3u8", "https://back-piestech28.github.io/digivision/v2/ch18.png"],
        ["index.html", "NULL"],
    ];
    const now = new Date;
    const hours = (now.getUTCHours() - 5 + 24) % 24
    let as = "index3.html#https://turnerlive.warnermediacdn.com/hls/live/2023183/aseast/noslate/VIDEO_1_5128000.m3u8"
    let asbanner = "https://back-piestech28.github.io/digivision/v2/ch7_alt.png"
    let cn = "index3.html#https://turnerlive.warnermediacdn.com/hls/live/2023160/tooneast/noslate/VIDEO_3_1928000.m3u8"
    let cnbanner = "https://back-piestech28.github.io/digivision/v2/ch7.png"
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
        ["Freeform", "Family Movies"],
        ["Comedy Central", "Comedy Shows"],
        ["Cartoon Network", "Cartoons"],
        ["NHK World", "Content about Japan"],
        ["TVP1", "Treść ogólna"],
        ["TVP2", "Programy rozrywkowe"],
        ["TVP Info", "Wiadomości 24/7"],
        ["TVP Sports", "Treści sportowe"],
        ["TVN", "Seriale i filmy"],
        ["Polsat", "Seriale, programy rozrywkowe, i filmy"],
        ["Polsat News", "Wiadomości 24/7"],
        ["TV4", "Seriale i filmy"],
        ["TV Puls", "programy rozrywkowe i filmy"],
        ["4FUN", "Teledyski"],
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
        ["https://www.wwlp.com/watch-live/", "https://back-piestech28.github.io/digivision/v2/ch1.png"],
        ["https://localnow.com/channels/nbc-boston-news", "https://back-piestech28.github.io/digivision/v2/ch2.png"],
        ["https://www.newsnationnow.com/news-nation-live/", "https://back-piestech28.github.io/digivision/v2/ch3.png"],
        ["index2.html#https://turnerlive.warnermediacdn.com/hls/live/2023168/tnteast/slate/VIDEO_0_3564000.m3u8", "https://back-piestech28.github.io/digivision/v2/ch4.png"],
        ["https://pluto.tv/us/watch/live-tv/18450/", "https://back-piestech28.github.io/digivision/v2/ch5.png"],
        ["https://tvnow247.top/watch/comedy-central/", "https://back-piestech28.github.io/digivision/v2/ch6.png"],
        ["index2.html#cnas", "https://back-piestech28.github.io/digivision/v2/ch7.png"],
        ["index2.html#https://a-cdn.herringnetwork.com/affiliate/awee/playlist.m3u8", "https://back-piestech28.github.io/digivision/v2/ch8.png"],
        ["https://vod.tvp.pl/live,1/tvp-1,399697", "https://back-piestech28.github.io/digivision/v2/ch9.png"],
        ["https://vod.tvp.pl/live,1/tvp-2,399698", "https://back-piestech28.github.io/digivision/v2/ch10.png"],
        ["https://www.tvp.info/ogladaj-na-zywo", "https://back-piestech28.github.io/digivision/v2/ch11.png"],
        ["https://vod.tvp.pl/live,1/tvp-sport,399702", "https://back-piestech28.github.io/digivision/v2/ch12.png"],
        ["https://player.pl/live/tvn-hd,1908473", "https://back-piestech28.github.io/digivision/v2/ch13.png"],
        ["https://player.pl/live/polsat,11046756", "https://back-piestech28.github.io/digivision/v2/ch14.png"],
        ["https://tvivu.com/watch/polsat-news", "https://back-piestech28.github.io/digivision/v2/ch15.png"],
        ["https://player.pl/live/tv-4,11046757", "https://back-piestech28.github.io/digivision/v2/ch16.png"],
        ["https://player.pl/live/tv-puls,9353728", "https://back-piestech28.github.io/digivision/v2/ch17.png"],
        ["https://stream.4fun.tv:8888/hls/4f.m3u8", "https://back-piestech28.github.io/digivision/v2/ch18.png"],
    ];
    const now = new Date;
    const hours = (now.getUTCHours() - 5 + 24) % 24
    let as = "index2.html#https://turnerlive.warnermediacdn.com/hls/live/2023183/aseast/noslate/VIDEO_1_5128000.m3u8"
    let asbanner = "https://back-piestech28.github.io/digivision/v2/ch7_alt.png"
    let cn = "index2.html#https://turnerlive.warnermediacdn.com/hls/live/2023160/tooneast/noslate/VIDEO_3_1928000.m3u8"
    let cnbanner = "https://back-piestech28.github.io/digivision/v2/ch7.png"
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