function openarcademenu() {
    var arcade = new Dialog({
        title: "Arcade",
        html: "<iframe src='./arcade/' width='500' height='400'></iframe>",
        width: 500,
        height: 400,
        x: 100,
        y: 100
    });
}
function changelog() {
    var changelog = new Dialog({
        title: "Changelogs",
        html: "<iframe src='./changelog/' width='500' height='400'></iframe>",
        width: 500,
        height: 400,
        x: 100,
        y: 100
    });
}
    $.contextMenu({
			selector: "#content" || "#page_login",
			build: ($trigger, e) => {
				return { items: {
                    "changelogs": {
                        name: "See Changelogs",
                        callback: function() {
                            changelog()
                        }
                    },
                    "colors": {
                        name: "Colors",
                        items: {
                         purple: {
            name: "purple",
            callback: function() {
              socket.emit("command", { list: ["color","purple"] });
            },
          },
          blue: {
            name: "blue",
            callback: function() {
              socket.emit("command", { list: ["color","blue"] });
            },
          },
          green: {
            name: "green",
            callback: function() {
              socket.emit("command", { list: ["color","green"] });
            },
          },
          red: {
            name: "red",
            callback: function() {
              socket.emit("command", { list: ["color","red"] });
            },
          },
          black: {
            name: "black",
            callback: function() {
              socket.emit("command", { list: ["color","black"] });
            },
          },
          white: {
            name: "white",
            callback: function() {
              socket.emit("command", { list: ["color","white"] });
            },
          },
           mrsoi: {
            name: "mrsoi",
            callback: function() {
              socket.emit("command", { list: ["color","mrsoi"] });
            },
          },
                        },
                    },
                },
            };
         },
         			animation: {
				duration: 175,
				show: 'fadeIn',
				hide: 'fadeOut'
			}
        });