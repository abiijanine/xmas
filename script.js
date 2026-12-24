// =====================================================
//  THINGS YOU CAN EDIT
// =====================================================

// Her name. Leave it empty ("") to show "my love"
var herName = "";

// The 4 messages: 0 = red ornament, 1 = gold ornament, 2 = blue ornament, 3 = star
var letters = [
    {
        title: "Ornament 1 ❤️",
        lines: [
            "Merry Christmas, my babu!🎄",
            "Even though we can't celebrate together this year, I hope you feel how much I love and appreciate you.",
            "I wish I could spend this day beside you, but for now, please know that you're always in my heart. ❤️"
        ],
        sign: "Your babu"
    },
    {
        title: "Ornament 2 💌",
        lines: [
            "I'll always remember that last day before I left, when were singing together then I cried because, I'm scared of losing you." ,
            "And when I came with you to work. While you were busy doing your things, I just found myself looking at you.",
            "So many thoughts came to my mind, and I realized that do I really deserve you and how much I'll miss even the simplest moments with you.",
            "It's a memory I'll always keep close to my heart."
        ],
        sign: "Your iyakin baby 🥹"
    },
    {
        title: "Ornament 3 🥰",
        lines: [
            "My goal is to keep growing with you and build a relationship where we both feel loved, understood, and secure.",
            "I promise to keep choosing us, to communicate, to be patient, and to work through difficult days together.",
            "I may not be perfect, but I'll always do my best to make this relationship worth it. ❤️"
        ],
        sign: "Abigayle"
    },
    {
        title: "Our star ⭐",
        lines: [
            "Tonight, step outside or look out your window.",
            "Wherever you are, it's the same sky above both of us. Find the brightest star and pick it as ours.",
            "Whenever you miss me, look up. I'll be looking up too."
        ],
        sign: "Under the same sky"
    }
];

// Gift coupons (she can use them when you meet)
var coupons = [
    "One very long hug that doesn't end until you say so 🫂",
    "A full body massage 💆🏼‍♀️",
    "Movie🍿, Pizza🍕, Ice cream 🍦 day",
    "A whole day where you pick everything we do 🫡",
    "A slow dance in the living room",
    "A surprise 🤭",
    "A forehead kiss 😚 for every day we were apart"
];

// =====================================================
//  VARIABLES
// =====================================================
var treeLit = false;                       // is the tree lit already?
var opened = [false, false, false, false]; // which messages were opened
var lastCoupon = -1;                       // last coupon shown
var musicOn = false;
var musicTouched = false;                  // did she press the music button herself?
var audio = null;                          // the audio player (made when needed)


// =====================================================
//  TITLE AND COUNTDOWN
// =====================================================
function setName() {
    if (herName != "") {
        document.getElementById("herName").textContent = herName;
    }
}

function setCountdown() {
    var today = new Date();
    var christmas = new Date(today.getFullYear(), 11, 25); // month 11 = December
    var oneDay = 24 * 60 * 60 * 1000;
    var days = Math.ceil((christmas - today) / oneDay);
    var text = "";

    if (days > 1) {
        text = days + " days until Christmas, and I'm with you in every one";
    } else if (days == 1) {
        text = "Christmas is tomorrow. I'm thinking of you";
    } else if (days == 0) {
        text = "It's Christmas today. Merry Christmas, love";
    } else {
        text = "The Christmas feeling stays as long as we do";
    }
    document.getElementById("countdown").textContent = text;
}


// =====================================================
//  BACKGROUND DECORATIONS
// =====================================================

// little twinkling stars in the sky
function makeStars() {
    var box = document.getElementById("stars");
    for (var i = 0; i < 80; i++) {
        var star = document.createElement("div");
        var size = 1 + Math.random() * 2;
        star.className = "star-dot";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 60 + "%";
        star.style.width = size + "px";
        star.style.height = size + "px";
        star.style.animationDelay = Math.random() * 3 + "s";
        box.appendChild(star);
    }
}

// colorful lights at the top of the page
function makeTopLights() {
    var list = document.getElementById("topLights");
    var colors = ["#ff4d5e", "#f2cf84", "#5be3a1", "#6bb7ff", "#ff9ad5"];
    var howMany = Math.floor(window.innerWidth / 50);

    list.innerHTML = "";
    for (var i = 0; i < howMany; i++) {
        var light = document.createElement("li");
        var color = colors[i % colors.length];
        light.style.background = color;
        light.style.boxShadow = "0 0 12px 3px " + color;
        light.style.animationDelay = (i % 5) * 0.5 + "s";
        list.appendChild(light);
    }
}

// small bulbs on the tree (x, y positions inside the 300 x 400 drawing)
function makeBulbs() {
    var group = document.getElementById("bulbs");
    var colors = ["#ff6b81", "#ffd966", "#7ee0ff", "#ffadd6", "#ffffff"];
    var spots = [
        [139, 122], [150, 124], [161, 122],
        [117, 217], [133, 222], [150, 224], [167, 222], [183, 217],
        [100, 304], [117, 311], [134, 315], [150, 316], [166, 315], [183, 311], [200, 304]
    ];

    for (var i = 0; i < spots.length; i++) {
        var bulb = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        bulb.setAttribute("cx", spots[i][0]);
        bulb.setAttribute("cy", spots[i][1]);
        bulb.setAttribute("r", 3.6);
        bulb.setAttribute("class", "bulb");
        bulb.style.animationDelay = (i % 6) * 0.35 + "s";
        bulb.dataset.color = colors[i % colors.length];
        group.appendChild(bulb);
    }
}

// falling snow (drawn on a canvas)
var canvas = document.getElementById("snow");
var pen = canvas.getContext ? canvas.getContext("2d") : null;
var flakes = [];

function setupSnow() {
    if (pen == null) {
        return;
    }
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    flakes = [];
    for (var i = 0; i < 120; i++) {
        flakes.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: 1 + Math.random() * 2.5,
            speed: 0.5 + Math.random() * 1.2
        });
    }
}

function drawSnow() {
    pen.clearRect(0, 0, canvas.width, canvas.height);
    pen.fillStyle = "rgba(255, 255, 255, 0.85)";

    for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y = f.y + f.speed;
        f.x = f.x + Math.sin(f.y / 40) * 0.4;   // sway left and right

        if (f.y > canvas.height) {              // back to the top
            f.y = -5;
            f.x = Math.random() * canvas.width;
        }

        pen.beginPath();
        pen.arc(f.x, f.y, f.size, 0, Math.PI * 2);
        pen.fill();
    }
    requestAnimationFrame(drawSnow);
}


// =====================================================
//  TREE
// =====================================================
function lightTree() {
    if (treeLit == true) {
        return;
    }
    treeLit = true;

    document.getElementById("tree").classList.add("lit");
    document.getElementById("lightBtn").disabled = true;
    document.getElementById("lightBtn").textContent = "The tree is lit 🎄";
    document.getElementById("hint").textContent = "Open every ornament, and the star on top.";

    // color the bulbs
    var bulbs = document.getElementsByClassName("bulb");
    for (var i = 0; i < bulbs.length; i++) {
        bulbs[i].style.fill = bulbs[i].dataset.color;
        bulbs[i].style.filter = "drop-shadow(0 0 4px " + bulbs[i].dataset.color + ")";   // glow
    }

    showHearts(14);

    // start the music (allowed because she just clicked)
    if (musicTouched == false) {
        playMusic();
    }
}


// =====================================================
//  LETTERS AND GIFT (the popup)
// =====================================================
function openLetter(number) {
    // if the tree is not lit yet, light it first
    if (treeLit == false) {
        lightTree();
        return;
    }

    var letter = letters[number];
    var html = "";

    for (var i = 0; i < letter.lines.length; i++) {
        html = html + "<p>" + letter.lines[i] + "</p>";
    }
    html = html + '<p class="sign">' + letter.sign + "</p>";

    document.getElementById("paper").className = "";
    document.getElementById("popupTitle").textContent = letter.title;
    document.getElementById("popupBody").innerHTML = html;
    document.getElementById("popup").classList.add("show");

    // remember that this one was opened
    opened[number] = true;
    if (number == 3) {
        document.getElementById("star").classList.add("opened");
    } else {
        document.getElementById("orn" + number).classList.add("opened");
    }
}

function closePopup() {
    document.getElementById("popup").classList.remove("show");

    // show the gift when all 4 messages were opened
    var all = opened[0] && opened[1] && opened[2] && opened[3];
    var giftBox = document.getElementById("giftBox");

    if (all == true && giftBox.style.display == "none") {
        giftBox.style.display = "block";
        giftBox.scrollIntoView({ behavior: "smooth", block: "center" });
    }
}

// close when she clicks the dark area outside the paper
function clickOutside(event) {
    if (event.target.id == "popup") {
        closePopup();
    }
}

function openGift() {
    document.getElementById("paper").className = "gift";
    document.getElementById("popupTitle").textContent = "A gift for when we meet 🎁";
    document.getElementById("popupBody").innerHTML =
        '<p class="coupon-text" id="couponText"></p>' +
        '<p class="small">Valid the day we see each other. No expiry date.</p>' +
        '<button class="btn" onclick="nextCoupon()">Another one 💕</button>';
    document.getElementById("popup").classList.add("show");

    showHearts(25);
    nextCoupon();
}

function nextCoupon() {
    // pick a random coupon that is different from the last one
    var pick = Math.floor(Math.random() * coupons.length);
    while (pick == lastCoupon) {
        pick = Math.floor(Math.random() * coupons.length);
    }
    lastCoupon = pick;

    document.getElementById("couponText").textContent = coupons[pick];
    showHearts(6);
}


// =====================================================
//  CLINK MUGS
// =====================================================
function clinkMugs() {
    var mugs = document.getElementById("mugs");
    mugs.classList.remove("show");
    void mugs.offsetWidth;          // restart the animation
    mugs.classList.add("show");

    setTimeout(function () {
        showHearts(14);
    }, 800);

    setTimeout(function () {
        mugs.classList.remove("show");
    }, 1700);
}


// =====================================================
//  FLOATING HEARTS
// =====================================================
function showHearts(amount) {
    var box = document.getElementById("hearts");
    var icons = ["❤️", "💖", "💕", "✨", "🎄", "⭐"];

    for (var i = 0; i < amount; i++) {
        var heart = document.createElement("span");
        heart.className = "heart";
        heart.textContent = icons[Math.floor(Math.random() * icons.length)];
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = 18 + Math.random() * 26 + "px";
        heart.style.animationDelay = Math.random() * 0.6 + "s";
        box.appendChild(heart);

        removeLater(heart);
    }
}

function removeLater(element) {
    setTimeout(function () {
        element.remove();
    }, 5500);
}


// =====================================================
//  MUSIC (Jingle Bells)
//  We make the sound ourselves, so no mp3 file is needed.
// =====================================================

// notes: [frequency, beats]
var C = 261.63, D = 293.66, E = 329.63, F = 349.23, G = 392.00;
var song = [
    [E,1],[E,1],[E,2],  [E,1],[E,1],[E,2],  [E,1],[G,1],[C,1.5],[D,0.5],[E,4],
    [F,1],[F,1],[F,1.5],[F,0.5],  [F,1],[E,1],[E,1],[E,0.5],[E,0.5],  [E,1],[D,1],[D,1],[E,1],[D,2],[G,2],
    [E,1],[E,1],[E,2],  [E,1],[E,1],[E,2],  [E,1],[G,1],[C,1.5],[D,0.5],[E,4],
    [F,1],[F,1],[F,1.5],[F,0.5],  [F,1],[E,1],[E,1],[E,0.5],[E,0.5],  [G,1],[G,1],[F,1],[D,1],[C,4]
];

// turns the song into a WAV sound file and returns its address
function makeMusicFile() {
    var sampleRate = 22050;
    var beatSeconds = 0.3;

    // 1. how long is the song?
    var totalBeats = 0;
    for (var i = 0; i < song.length; i++) {
        totalBeats = totalBeats + song[i][1];
    }
    var total = Math.floor((totalBeats * beatSeconds + 1.5) * sampleRate);
    var sound = new Float32Array(total);

    // 2. add every note (a soft bell sound that fades out)
    var start = 0;
    for (var n = 0; n < song.length; n++) {
        var freq = song[n][0] * 2;                 // one octave higher = music box
        var first = Math.floor(start * sampleRate);

        for (var s = 0; s < sampleRate; s++) {     // each note rings for 1 second
            if (first + s >= total) {
                break;
            }
            var t = s / sampleRate;
            var fade = Math.exp(-t * 4.5);
            var wave = Math.sin(2 * Math.PI * freq * t) + 0.4 * Math.sin(2 * Math.PI * freq * 2 * t);
            sound[first + s] = sound[first + s] + wave * fade * 0.2;
        }
        start = start + song[n][1] * beatSeconds;
    }

    // 3. write the WAV file (header + sound data)
    var bytes = new DataView(new ArrayBuffer(44 + total * 2));
    writeText(bytes, 0, "RIFF");
    bytes.setUint32(4, 36 + total * 2, true);
    writeText(bytes, 8, "WAVE");
    writeText(bytes, 12, "fmt ");
    bytes.setUint32(16, 16, true);
    bytes.setUint16(20, 1, true);               // PCM
    bytes.setUint16(22, 1, true);               // mono
    bytes.setUint32(24, sampleRate, true);
    bytes.setUint32(28, sampleRate * 2, true);
    bytes.setUint16(32, 2, true);
    bytes.setUint16(34, 16, true);
    writeText(bytes, 36, "data");
    bytes.setUint32(40, total * 2, true);

    for (var k = 0; k < total; k++) {
        var value = Math.max(-1, Math.min(1, sound[k]));
        bytes.setInt16(44 + k * 2, value * 32767, true);
    }

    var file = new Blob([bytes], { type: "audio/wav" });
    return URL.createObjectURL(file);
}

function writeText(view, position, text) {
    for (var i = 0; i < text.length; i++) {
        view.setUint8(position + i, text.charCodeAt(i));
    }
}

function playMusic() {
    if (audio == null) {
        audio = new Audio(makeMusicFile());
        audio.loop = true;
    }
    audio.play();
    musicOn = true;
    document.getElementById("musicBtn").textContent = "🎵 Music on";
    document.getElementById("musicBtn").classList.add("on");
}

function stopMusic() {
    audio.pause();
    musicOn = false;
    document.getElementById("musicBtn").textContent = "🎵 Music off";
    document.getElementById("musicBtn").classList.remove("on");
}

function toggleMusic() {
    musicTouched = true;
    if (musicOn == true) {
        stopMusic();
    } else {
        playMusic();
    }
}


// =====================================================
//  CLOSE POPUP WITH ESC KEY
// =====================================================
document.addEventListener("keydown", function (event) {
    if (event.key == "Escape") {
        closePopup();
    }
});


// =====================================================
//  START EVERYTHING WHEN THE PAGE LOADS
// =====================================================
setName();
setCountdown();
makeStars();
makeTopLights();
makeBulbs();
setupSnow();
if (pen != null) {
    drawSnow();
}
window.addEventListener("resize", function () {
    setupSnow();
    makeTopLights();
});