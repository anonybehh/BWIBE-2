function openarcademenu() {
    var arcade = new Dialog({
        title: "Arcade",
        class: "flex_window",
        html: "<iframe src='./arcade/' style='width: 100%; height: 100%;'></iframe>",
        width: 500,
        height: 400,
        x: 100,
        y: 100
    });
}
function changelog() {
    var changelog = new Dialog({
        title: "Changelogs",
        class: "flex_window",
        html: "<iframe src='./changelog/' style='width: 100%; height: 100%;'></iframe>",
        width: 500,
        height: 400,
        x: 100,
        y: 100
    });
}
function readme() {
    var readme = new Dialog({
        title: "Readme",
        class: "flex_window",
        html: "<iframe src='./readme/' style='width: 100%; height: 100%;'></iframe>",
        width: 500,
        height: 400,
        x: 100,
        y: 100
    });
}
function rulesa() {
    var rulesa = new Dialog({
        title: "Rules",
        class: "flex_window",
        html: "<iframe src='./rules/' style='width: 100%; height: 100%;'></iframe>",
        width: 500,
        height: 400,
        x: 100,
        y: 100
    });
}
function startProgramFromStartMenu(program) {
   $("#start_menu").fadeOut(100);
  if (program == "settings") {
     openSettings();
  }
  if (program == "arcade") {
    openarcademenu();
  } 
  if (program == "poll") {
    if (runlevel < 1) {
      alert("blessed=true");
      return;
    }
    var pollname = prompt("Enter the name of the poll.");
    socket.emit("command", {list: ["poll", pollname]});
  }
  if (program == "vm") {
    new Dialog({
        title: "IdealBOX Virtual Machine",
        html: `<iframe src="./vmlist" style="width: 100%; height: 100%;"></iframe>`,
        height: 700,
        width: 800
      })
  }
}
function openStartMenu() {
  $("#start_menu").fadeIn(100);
}
function OpenProgram(program) {
    if (program == "vm") {
      new Dialog({
        title: "IdealBOX Virtual Machine",
        html: `<iframe src="./vmlist" style="width: 100%; height: 100%;"></iframe>`,
        height: 700,
        width: 800
      })
    }
}
    $.contextMenu({
			selector: "#content",
			build: ($trigger, e) => {
				return { items: {
                    "changelogs": {
                        name: "See Changelogs",
                        callback: function() {
                            changelog()
                        }
                    },
                                        "rm": {
                        name: "Readme",
                        callback: function() {
                            readme()
                        }
                    },
                    "r": {
                        name: "Rules",
                        callback: function() {
                            rulesa()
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
          expanddong: {
            name: "expanddong",
            callback: function() {
              socket.emit("command", { list: ["color","expanddong"] });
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
          mrsoi2: {
            name: "mrsoi2",
            callback: function() {
              socket.emit("command", { list: ["color","mrsoi2"] });
            },
          },
          nazar: {
            name: "nazar",
            callback: function() {
              socket.emit("command", { list: ["color","nazar"] });
            },
          },
          nazar2: {
            name: "nazar2",
            callback: function() {
              socket.emit("command", { list: ["color","nazar2"] });
            },
          },
          nazar3: {
            name: "nazar3",
            callback: function() {
              socket.emit("command", { list: ["color","nazar3"] });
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
 $.contextMenu({
			selector: "#page_login",
			build: ($trigger, e) => {
			return { items: {
                    "changelogs": {
                        name: "See Changelogs",
                        callback: function() {
                            changelog()
                        }
                    },
                    "rm": {
                        name: "Readme",
                        callback: function() {
                            readme()
                        }
                    },
                    "r": {
                        name: "Rules",
                        callback: function() {
                            rulesa()
                        }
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