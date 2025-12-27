function playmusic() {
    var title = prompt("Enter the title.");
    var musicurl = prompt('Enter the URL of the music.');
    socket.emit("command", {list: ["playmusic", {title: title, url: musicurl}]});
}