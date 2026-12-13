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
        ["index3.html#https://player-tvcultura.stream.uol.com.br/live/tvcultura.m3u8", "https://back-piestech28.github.io/digivision/ch9.png"],
        ["index3.html#https://rnw-rn.otteravision.com/rnw/rn/rnw_rn.m3u8", "https://back-piestech28.github.io/digivision/ch10.png"],
        ["index3.html#https://rnw-rn.otteravision.com/rnw/rn/rnw_rn.m3u8", "https://back-piestech28.github.io/digivision/ch11.png"],
        ["index3.html#https://cdn.jmvstream.com/w/LVW-10842/LVW10842_513N26MDBL/chunklist.m3u8", "https://back-piestech28.github.io/digivision/ch12.png"],
        ["index3.html#https://6836041ea1117.streamlock.net/cverde/cverde/playlist.m3u8", "https://back-piestech28.github.io/digivision/ch13.png"],
        ["index3.html#https://video24.mais.uol.com.br/live/6146.m3u8", "https://back-piestech28.github.io/digivision/ch14.png"],
        ["index3.html#https://tvbrasil-stream.ebc.com.br/index.m3u8", "https://back-piestech28.github.io/digivision/ch15.png"],
        ["index3.html#https://redebrasil.nuvemplay.live/hls/stream.m3u8", "https://back-piestech28.github.io/digivision/ch16.png"],
        ["index.html", "NULL"],
    ];
    const now = new Date();
    const hours = (now.getUTCHours() - 5 + 24) % 24;
    let as = "index2.html#https://turnerlive.warnermediacdn.com/hls/live/2023183/aseast/noslate/VIDEO_1_5128000.m3u8";
    let cn = "index2.html#https://turnerlive.warnermediacdn.com/hls/live/2023160/tooneast/noslate/VIDEO_3_1928000.m3u8";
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
        ["TV Cultura", "Conteúdo geral"],
        ["TV Educação", "Conteúdo educacional"],
        ["Record News", "Notícias 24 horas por dia, 7 dias por semana."],
        ["Record TV", "Telenovelas"],
        ["SBT", "Telenovelas e programas de reality show"],
        ["Canal UOL", "Telenovelas"],
        ["TV Brasil", "Conteúdo geral"],
        ["Rede Brasil", "Programas de TV antigos"],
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
        ["https://tvnow247.top/watch/comedy-central/", "https://back-piestech28.github.io/digivision/ch6.png"],
        ["index2.html#cnas", "https://back-piestech28.github.io/digivision/ch7.png"],
        ["index2.html#https://a-cdn.herringnetwork.com/affiliate/awee/playlist.m3u8", "https://back-piestech28.github.io/digivision/ch8.png"],
        ["index2.html#https://a-cdn.herringnetwork.com/affiliate/awee/playlist.m3u8", "https://back-piestech28.github.io/digivision/ch8.png"],
        ["index2.html#https://player-tvcultura.stream.uol.com.br/live/tvcultura.m3u8", "https://back-piestech28.github.io/digivision/ch9.png"],
        ["index2.html#https://rnw-rn.otteravision.com/rnw/rn/rnw_rn.m3u8", "https://back-piestech28.github.io/digivision/ch10.png"],
        ["index2.html#https://rnw-rn.otteravision.com/rnw/rn/rnw_rn.m3u8", "https://back-piestech28.github.io/digivision/ch11.png"],
        ["index2.html#https://cdn.jmvstream.com/w/LVW-10842/LVW10842_513N26MDBL/chunklist.m3u8", "https://back-piestech28.github.io/digivision/ch12.png"],
        ["index2.html#https://6836041ea1117.streamlock.net/cverde/cverde/playlist.m3u8", "https://back-piestech28.github.io/digivision/ch13.png"],
        ["index2.html#https://video24.mais.uol.com.br/live/6146.m3u8", "https://back-piestech28.github.io/digivision/ch14.png"],
        ["index2.html#https://tvbrasil-stream.ebc.com.br/index.m3u8", "https://back-piestech28.github.io/digivision/ch15.png"],
        ["index2.html#https://redebrasil.nuvemplay.live/hls/stream.m3u8", "https://back-piestech28.github.io/digivision/ch16.png"],
    ];
    const now = new Date();
    const hours = (now.getUTCHours() - 5 + 24) % 24;
    let as = "index2.html#https://turnerlive.warnermediacdn.com/hls/live/2023183/aseast/noslate/VIDEO_1_5128000.m3u8";
    let cn = "index2.html#https://turnerlive.warnermediacdn.com/hls/live/2023160/tooneast/noslate/VIDEO_3_1928000.m3u8";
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

