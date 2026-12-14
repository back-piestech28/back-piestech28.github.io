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
        ["index3.html#https://streaming-live.rtp.pt/liverepeater/smil:rtpi.smil/chunklist_b1290000_slpt.m3u8", "https://back-piestech28.github.io/digivision/ch9.png"],
        ["index2.html#https://sic.pt/direto", "https://back-piestech28.github.io/digivision/ch10.png"],
        ["index2.html#tvi", "https://back-piestech28.github.io/digivision/ch11.png"],
        ["index2.html#https://cnnportugal.iol.pt/direto", "https://back-piestech28.github.io/digivision/ch12.png"],
        ["index2.html#https://embedzaum.st/tnt", "https://back-piestech28.github.io/digivision/ch13.png"],
        ["index2.html#https://rdcanais.pro/amc", "https://back-piestech28.github.io/digivision/ch14.png"],
        ["index2.html#https://rdcanais.pro/cartoonnetwork", "https://back-piestech28.github.io/digivision/ch15.png"],
        ["index2.html#https://135580b51c3ade538fac8f8872294b5c.ebtv2.lat/pt_sportv1", "https://back-piestech28.github.io/digivision/ch16.png"],
        ["index.html", "NULL"],
    ];
    const now = new Date;
    const hours = (now.getUTCHours() - 5 + 24) % 24
    let as = "index3.html#https://turnerlive.warnermediacdn.com/hls/live/2023183/aseast/noslate/VIDEO_1_5128000.m3u8"
    let asbanner = "https://back-piestech28.github.io/digivision/ch7_alt.png"
    let cn = "index3.html#https://turnerlive.warnermediacdn.com/hls/live/2023160/tooneast/noslate/VIDEO_3_1928000.m3u8"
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
    tviurl = tviget();
    tviurl = "index3.html#" + tviurl;
    channeldb[11][0] = tviurl;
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
        ["RTP Mundo", "Conteúdo variado"],
        ["SIC", "Telenovelas"],
        ["TVI Internacional", "Telenovelas e programas de reality show"],
        ["CNN Portugal", "Notícias 24 horas por dia, 7 dias por semana."],
        ["TNT Português", "Filmes"],
        ["AMC Português", "Filmes e séries"],
        ["Cartoon Network Português", "Desenhos animados"],
        ["Sports 1", "Canal de desporto"],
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
        ["https://www.wwlp.com/watch-live/", "https://back-piestech28.github.io/digivision/ch1.png"],
        ["https://localnow.com/channels/nbc-boston-news", "https://back-piestech28.github.io/digivision/ch2.png"],
        ["https://www.newsnationnow.com/news-nation-live/", "https://back-piestech28.github.io/digivision/ch3.png"],
        ["index2.html#https://turnerlive.warnermediacdn.com/hls/live/2023168/tnteast/slate/VIDEO_0_3564000.m3u8", "https://back-piestech28.github.io/digivision/ch4.png"],
        ["https://pluto.tv/us/watch/live-tv/18450/", "https://back-piestech28.github.io/digivision/ch5.png"],
        ["https://tvnow247.top/watch/comedy-central/", "https://back-piestech28.github.io/digivision/ch6.png"],
        ["index2.html#cnas", "https://back-piestech28.github.io/digivision/ch7.png"],
        ["index2.html#https://a-cdn.herringnetwork.com/affiliate/awee/playlist.m3u8", "https://back-piestech28.github.io/digivision/ch8.png"],
        ["index2.html#https://streaming-live.rtp.pt/liverepeater/smil:rtpi.smil/chunklist_b1290000_slpt.m3u8", "https://back-piestech28.github.io/digivision/ch9.png"],
        ["https://sic.pt/direto", "https://back-piestech28.github.io/digivision/ch10.png"],
        ["index2.html#tvi", "https://back-piestech28.github.io/digivision/ch11.png"],
        ["https://cnnportugal.iol.pt/direto", "https://back-piestech28.github.io/digivision/ch12.png"],
        ["https://embedzaum.st/tnt", "https://back-piestech28.github.io/digivision/ch13.png"],
        ["https://rdcanais.pro/amc", "https://back-piestech28.github.io/digivision/ch14.png"],
        ["https://rdcanais.pro/cartoonnetwork", "https://back-piestech28.github.io/digivision/ch15.png"],
        ["https://135580b51c3ade538fac8f8872294b5c.ebtv2.lat/pt_sportv1", "https://back-piestech28.github.io/digivision/ch16.png"],
    ];
    const now = new Date;
    const hours = (now.getUTCHours() - 5 + 24) % 24
    let as = "index2.html#https://turnerlive.warnermediacdn.com/hls/live/2023183/aseast/noslate/VIDEO_1_5128000.m3u8"
    let asbanner = "https://back-piestech28.github.io/digivision/ch7_alt.png"
    let cn = "index2.html#https://turnerlive.warnermediacdn.com/hls/live/2023160/tooneast/noslate/VIDEO_3_1928000.m3u8"
    let cnbanner = "https://back-piestech28.github.io/digivision/ch7.png"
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
    tviurl = tviget();
    tviurl = "index2.html#" + tviurl;
    channeldb[10][0] = tviurl;
    return channeldb;
}


function tviget() {
    let url = "https://raw.githubusercontent.com/LITUATUI/M3UPT/refs/heads/main/M3U/TVI_Internacional.m3u8";
    try {
        const xhr = new XMLHttpRequest();
        xhr.open("GET", url, false); // false = synchronous (can freeze UI)
        xhr.send(null);

        if (xhr.status === 200) {
            // Extract the first URL from the M3U file
            const match = xhr.responseText.match(/https:\/\/\S+/);
            if (match) {
                return match[0];
            }
        }
    } catch (error) {
        console.error("Failed to fetch TVI:", error);
    }
    return null;
}