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
    channeldb[13][0] = tviurl;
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
    tviurl = "index3.html#" + tviurl;
    channeldb[12][0] = tviurl;
    return channeldb;
}


function tviget() {
    let url = "https://raw.githubusercontent.com/LITUATUI/M3UPT/refs/heads/main/M3U/TVI_Internacional.m3u8";
    
    try {
        xhr = new XMLHttpRequest();
        xhr.open("GET", url, false); 
        xhr.send(null);
function tviget() {
    let url = "https://raw.githubusercontent.com/LITUATUI/M3UPT/refs/heads/main/M3U/TVI_Internacional.m3u8";
    try {
        xhr = new XMLHttpRequest();
        xhr.open("GET", url, false); 
        xhr.send(null);

        if (xhr.status === 200) {
            match = xhr.responseText.match(/https:\/\/\S+/);
            if (match) {
                return match[0];
            }
        }
    } catch (error) {
        console.error("Failed to fetch GitHub file synchronously:", error);
    }
    
    return null;
}

        if (xhr.status === 200) {
            match = xhr.responseText.match(/https:\/\/\S+/);
            if (match) {
                return match[0];
            }
        }
    } catch (error) {
        console.error("Failed to fetch GitHub file synchronously:", error);
    }
    
    return null;
}
