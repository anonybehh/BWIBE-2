// ITZ SETUP TIME! GEG GEG GEG GEG!
let setup = 0;
let lastZ = 1;
let dragged = null;
let dragX = 0;
let dragY = 0;
var tips = [
    "If you're bullied, mute them!",
    "Don't support nazar (A.K.A prolapzar). They're retarded, THEY. FUCKING. SCREECHED AT IDEALBEHH. (me and also they're a ESL)", // and also fuck you nazar
    "This version is still in development, expect bugs!"
];
var facts = tips[Math.floor(Math.random() * tips.length)];
class Dialog {
    constructor(opt = {}) {
        if (opt.title == null) opt.title = "Window";
        opt.width = opt.width || 400;
        opt.height = opt.height || 300;
        this.x = opt.x || 0;
        this.y = opt.y || 0;
        opt.displaybutton = opt.displaybutton || "block"
        opt.button = opt.button || "OK";
        this.element = document.createElement("div");
        this.element.classList.add("window");
        if (opt.class) this.element.classList.add(opt.class);
        this.element.innerHTML = `
        <div class="window_header">
        ${sanitize(opt.title)}
        </div>
        <div class="window_body">
        <span class="window_content"></span>
        <button class="window_button" style="display: ${opt.displaybutton}">${opt.button}</button>
        </div>
        `;
        this.move(this.x, this.y);
        this.element.style.position = "absolute";
        this.element.style.zIndex = lastZ++ + 9999;
        this.element.querySelector(".window_header").onpointerdown = (e) => {
            dragged = this;
            dragX = e.pageX - this.x;
            dragY = e.pageY - this.y;
        };
        this.element.querySelector(".window_button").onclick = () => {
            this.element.remove();
            checkDialog();
        };
        this.element.style.width = `${opt.width}px`;
        this.element.style.height = `${opt.height}px`;
        this.element.querySelector(".window_content").innerHTML = opt.html;
        content.appendChild(this.element);
    }

    move(x, y) {
        this.x = x;
        this.y = y;
        this.element.style.left = `${x}px`;
        this.element.style.top = `${y}px`;
    }
}
function sanitize(text) {
    return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}
checkDialog = function() {
    setup++
    if (setup == 1) {
        localStorage.name = $("#name_input").val() || "Anonymous";
        new Dialog({
            title: "BonziRULES",
            html: "<center><br>Before setup, please read the rules. These are the rules: 1. Do <h1>NOT</h1> ever be a retard (ex: being immature, being a esl, and more retarded stuff). 2. Don't EVER post porn or gore. Posting them will result in a nuke or even a ban. 3. If you're a admin, then please, DON'T even try to admin abuse or leak the godword or kingword. Doing this will get you demoted or even banned. 4. NO RAIDS ALLOWED. And that's all.",
        width: 500,
        height: 200,
        x: 100,
        y: 100,
       button: "OK",
        buttondisplay: "block"
        })
    } else if (setup == 2) {
new Dialog({
            title: "Installing BWIBE 2",
            html: `<center><br><h1>Please wait while we install BWIBE 2.</h1><br><progress></progress> Fun fact: ${facts}`,
        width: 500,
        height: 200,
        x: 100,
        y: 100,
        buttondisplay: "none"
        })
        setTimeout(function(){
            localStorage.issetupdone = true;
           window.location.href = "./index.html";
        }, 50000)
    }
}
window.onpointermove = (e) => {
            if (dragged) {
                dragged.move(e.pageX - dragX, e.pageY - dragY);
            }
            if (chatLogDragged) {
                window.onresize();
                chat_log.style.width = `${e.pageX - dragX}px`;
            }
        };

        window.onpointerup = () => {
            dragged = null;
            chatLogDragged = false;
};
window.onload = () => {
    new Dialog({
        title: "BonziSETUP",
        html: "<center><br>Enter your name:<br><input type='text' id_'name_input' maxlength='25' placeholder='Type your name here...'></input><br> When you're done, click Next.",
        width: 500,
        height: 200,
        x: 100,
        y: 100,
        button: "Next",
    })
}