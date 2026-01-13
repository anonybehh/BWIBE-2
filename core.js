
     
// (holding a GPU) bonzitv again on bwibe 2? nice! i'm ready! (emergency alert system doppelganger warning appeared) wait what the hell? (JUMPSCARES YOU)
var bonziTvCommercialMode = false;
var bonziTvCool = false;

/* 
  "https://www.youtube.com/watch?v=97dyt7MXWpo",
  "https://www.youtube.com/watch?v=t0JyCdk5ymo",
  "https://www.youtube.com/watch?v=bzXzGMbdQfY",
  "https://www.youtube.com/watch?v=DuD_boVOl54",
  "https://www.youtube.com/watch?v=H50wW4eAFKo",
  "https://www.youtube.com/watch?v=APAcU3YBhYc",
  "https://www.youtube.com/watch?v=H50wW4eAFKo",
  "https://www.youtube.com/watch?v=MmB9b5njVbA",
  "https://www.youtube.com/watch?v=tYoO9XkCCHg",
  "https://www.youtube.com/watch?v=K0damuN_9bQ",
  "https://www.youtube.com/watch?v=hb59QZW2SCA",
  "https://www.youtube.com/watch?v=5ls7g9eH7ss",
  "https://www.youtube.com/watch?v=VJs_VALzi_8",
  "https://www.youtube.com/watch?v=GCA5CB5uUyA",
  "https://www.youtube.com/watch?v=Jz6FCFoL3k4",
  "https://www.youtube.com/watch?v=CDLyImqvqVY",
  "https://www.youtube.com/watch?v=Wt2rGmUmm2A",
  "https://www.youtube.com/watch?v=YnuYnzXUuGY",
  "https://www.youtube.com/watch?v=exjhztp_IQY"
*/
const fs = require("fs");
var blacklist = fs.readFileSync("./blacklist.txt").toString().replace(/\r/,"").split("\n");
// the clusterfuck of video ids
var videoIdsCommercials = [
  "https://www.youtube.com/watch?v=8zCV0v51xP8",
  "https://www.youtube.com/watch?v=cJyNen_Itm4",
  "https://www.youtube.com/watch?v=l1Kgbydcgpw",
  "https://www.youtube.com/watch?v=vqhbGGb7NMY",
  "https://www.youtube.com/watch?v=rXB2vDBIGEo",
  "https://www.youtube.com/watch?v=wfOMq9mGA5k",
  "https://www.youtube.com/watch?v=1FsrSxOpg7Y",
  "https://www.youtube.com/watch?v=52xCq9bseSQ",
  "https://www.youtube.com/watch?v=-oo-V6UDm-I",
  "https://www.youtube.com/watch?v=DqXXzrNxuHg",
  "https://www.youtube.com/watch?v=eH-8ejO4-l4",
  "https://www.youtube.com/watch?v=jX_2jzCacds",
  "https://www.youtube.com/watch?v=yHlgLvE7SOI",
  "https://www.youtube.com/watch?v=tA3jPPAMLAU",
  "https://www.youtube.com/watch?v=uje00oBh0Xs",
  "https://www.youtube.com/watch?v=KF-NkJsqsSA",
  "https://www.youtube.com/watch?v=rGWHt0Osz_I",
  "https://www.youtube.com/watch?v=bvX3tve5Qn4",
  "https://www.youtube.com/watch?v=rhJiny-wjDE",
  "https://www.youtube.com/watch?v=88cxenu68o8",
  "https://www.youtube.com/watch?v=mzpq7uCma2o",
  "https://www.youtube.com/watch?v=X-RLXG7YNo8",
  "https://www.youtube.com/watch?v=-zzRowx-plM",
  "https://www.youtube.com/watch?v=vJ9Jnmc_gsg",
  "https://www.youtube.com/watch?v=RkZM4_1giEQ",
  "https://www.youtube.com/watch?v=CQ-0iBtZ4P4",
  "https://www.youtube.com/watch?v=Lj9OBTVpa1Y",
  "https://www.youtube.com/watch?v=oxWbBe6fDCQ",
  "https://www.youtube.com/watch?v=2QhrGKUZm-s",
];
var videoIds4PM2430PM = [
  "https://www.youtube.com/watch?v=3-8AlKJwQ-4",
  "https://www.youtube.com/watch?v=t0GEToV6aB4",
  "https://www.youtube.com/watch?v=MmJ8NVLji84",
  "https://www.youtube.com/watch?v=_ClDFu1WmtM",
  "https://www.youtube.com/watch?v=St1DjbYbA88",
  "https://www.youtube.com/watch?v=YmXKQnyn8DI",
  "https://www.youtube.com/watch?v=Rq0PQyNqesM",
  "https://www.youtube.com/watch?v=A95ESwEBl4Q",
  "https://www.youtube.com/watch?v=vXZw29lK1Uk",
  "https://www.youtube.com/watch?v=n3nAZIPiYko",
  "https://www.youtube.com/watch?v=kTeHY_zuh3Y",
  "https://www.youtube.com/watch?v=aswzV7SSinI",
  "https://www.youtube.com/watch?v=MwKbQ1nk2ZI",
  "https://www.youtube.com/watch?v=W9DST-6jIBU",
  "https://www.youtube.com/watch?v=TDpxx5UqrVU",
  "https://www.youtube.com/watch?v=d-vB8qdNSYc",
  "https://www.youtube.com/watch?v=Gh0bczrw4NU",
  "https://www.youtube.com/watch?v=e2qY8JtjJag",
  "https://www.youtube.com/watch?v=9Lu99J5UsXs",
  "https://www.youtube.com/watch?v=SNK74ecgFKg"
];
var videoIds5PM = [
  "https://www.youtube.com/watch?v=3-8AlKJwQ-4",
  "https://www.youtube.com/watch?v=t0GEToV6aB4",
  "https://www.youtube.com/watch?v=MmJ8NVLji84",
  "https://www.youtube.com/watch?v=_ClDFu1WmtM",
  "https://www.youtube.com/watch?v=St1DjbYbA88",
  "https://www.youtube.com/watch?v=YmXKQnyn8DI",
  "https://www.youtube.com/watch?v=Rq0PQyNqesM",
  "https://www.youtube.com/watch?v=A95ESwEBl4Q",
  "https://www.youtube.com/watch?v=vXZw29lK1Uk",
  "https://www.youtube.com/watch?v=n3nAZIPiYko",
  "https://www.youtube.com/watch?v=kTeHY_zuh3Y",
  "https://www.youtube.com/watch?v=aswzV7SSinI",
  "https://www.youtube.com/watch?v=MwKbQ1nk2ZI",
  "https://www.youtube.com/watch?v=W9DST-6jIBU",
  "https://www.youtube.com/watch?v=TDpxx5UqrVU",
  "https://www.youtube.com/watch?v=d-vB8qdNSYc",
  "https://www.youtube.com/watch?v=Gh0bczrw4NU",
  "https://www.youtube.com/watch?v=e2qY8JtjJag",
  "https://www.youtube.com/watch?v=9Lu99J5UsXs",
  "https://www.youtube.com/watch?v=SNK74ecgFKg"
];
var videoIds6PM = [
  "https://www.youtube.com/watch?v=3-8AlKJwQ-4",
  "https://www.youtube.com/watch?v=t0GEToV6aB4",
  "https://www.youtube.com/watch?v=MmJ8NVLji84",
  "https://www.youtube.com/watch?v=_ClDFu1WmtM",
  "https://www.youtube.com/watch?v=St1DjbYbA88",
  "https://www.youtube.com/watch?v=YmXKQnyn8DI",
  "https://www.youtube.com/watch?v=Rq0PQyNqesM",
  "https://www.youtube.com/watch?v=A95ESwEBl4Q",
  "https://www.youtube.com/watch?v=vXZw29lK1Uk",
  "https://www.youtube.com/watch?v=n3nAZIPiYko",
  "https://www.youtube.com/watch?v=kTeHY_zuh3Y",
  "https://www.youtube.com/watch?v=aswzV7SSinI",
  "https://www.youtube.com/watch?v=MwKbQ1nk2ZI",
  "https://www.youtube.com/watch?v=W9DST-6jIBU",
  "https://www.youtube.com/watch?v=TDpxx5UqrVU",
  "https://www.youtube.com/watch?v=d-vB8qdNSYc",
  "https://www.youtube.com/watch?v=Gh0bczrw4NU",
  "https://www.youtube.com/watch?v=e2qY8JtjJag",
  "https://www.youtube.com/watch?v=9Lu99J5UsXs",
  "https://www.youtube.com/watch?v=SNK74ecgFKg"
];
var videoIds25MinutesofMSAgent = [
  "https://www.youtube.com/watch?v=3-8AlKJwQ-4",
  "https://www.youtube.com/watch?v=t0GEToV6aB4",
  "https://www.youtube.com/watch?v=MmJ8NVLji84",
  "https://www.youtube.com/watch?v=_ClDFu1WmtM",
  "https://www.youtube.com/watch?v=St1DjbYbA88",
  "https://www.youtube.com/watch?v=YmXKQnyn8DI",
  "https://www.youtube.com/watch?v=Rq0PQyNqesM",
  "https://www.youtube.com/watch?v=A95ESwEBl4Q",
  "https://www.youtube.com/watch?v=vXZw29lK1Uk",
  "https://www.youtube.com/watch?v=n3nAZIPiYko",
  "https://www.youtube.com/watch?v=kTeHY_zuh3Y",
  "https://www.youtube.com/watch?v=aswzV7SSinI",
  "https://www.youtube.com/watch?v=MwKbQ1nk2ZI",
  "https://www.youtube.com/watch?v=W9DST-6jIBU",
  "https://www.youtube.com/watch?v=TDpxx5UqrVU",
  "https://www.youtube.com/watch?v=d-vB8qdNSYc",
  "https://www.youtube.com/watch?v=Gh0bczrw4NU",
  "https://www.youtube.com/watch?v=e2qY8JtjJag",
  "https://www.youtube.com/watch?v=9Lu99J5UsXs",
  "https://www.youtube.com/watch?v=SNK74ecgFKg"
];
const log = require("./log.js").log;
const Ban = require("./ban.js");
const Utils = require("./utils.js");
const io = require('./index.js').io;
const settings = require("./json/config.json");
const sanitize = require('sanitize-html');
const hats = [
  "bowtie",
  "tophat",
  "bfdi",
  "bieber",
  "bucket",
  "elon",
  "evil",
  "kamala",
  "obama",
  "witch",
  "wizard",
  "chain"
];
const blessedhats = [
 "dank",
 "nopupil",
 "cigar",
 "propeller",
 "illuminati"
];
function filtertext(tofilter){
  var filtered = false;
  blacklist.forEach(listitem=>{
    if(tofilter.includes(listitem)) filtered = true;
  })
  return filtered;
}
let roomsPublic = [];
let rooms = {};
let usersAll = [];
let flood = [];
const { Webhook, MessageBuilder } = require('discord-webhook-node');
const hook = new Webhook("https://discord.com/api/webhooks/1452619297992998922/87TFlAtv508_HacVcDIPxsFEM-ZCxCrKcalKd94HO4cCx-OeDmowAWhrdezw1GXeblI3");
// const hook2 = new Webhook("https://discord.com/api/webhooks/1460664033333215418/_rwUOGJlRGFML2zCm7g9gd-62S-BzoA7P1lmDfgUSxDgrBuXejyUSkH7zjPqnlwzCBou");
exports.beat = function() {
    io.on('connection', function(socket) {
        new User(socket);
    });
};
var version = "1.4";
console.log(`Version: ${version}`);
function checkRoomEmpty(room) {
    if (room.users.length != 0) return;

    log.info.log('debug', 'removeRoom', {
        room: room
    });

    let publicIndex = roomsPublic.indexOf(room.rid);
    if (publicIndex != -1)
        roomsPublic.splice(publicIndex, 1);
    
    room.deconstruct();
    delete rooms[room.rid];
    delete room;
}

class Room {
    constructor(rid, prefs) {
        this.rid = rid;
        this.prefs = prefs;
        this.users = [];
        this.pollvotes = {};
        const date = new Date();
    const hours = date.getHours();
    const minutes = date.getMinutes();
    if (hours == 16 && minutes <= 30) {
      var num = Math.floor(Math.random() * videoIds4PM2430PM.length);
      var vid = videoIds4PM2430PM[num]
        .replace("https://www.youtube.com/watch?v=", "")
        .replace("https://www.youtube.com/", "");
      this.vid = vid;
    } else if (hours == 17) {
      var num = Math.floor(Math.random() * videoIds5PM.length);
      var vid = videoIds5PM[num]
        .replace("https://www.youtube.com/watch?v=", "")
        .replace("https://www.youtube.com/", "");
      this.vid = vid;
    } else if (hours == 14) {
      var num = Math.floor(Math.random() * videoIds5PM.length);
      var vid = videoIds5PM[num]
        .replace("https://www.youtube.com/watch?v=", "")
        .replace("https://www.youtube.com/", "");
      this.vid = vid;
    } else if (hours == 18 && minutes <= 30) {
      var num = Math.floor(Math.random() * videoIds6PM.length);
      var vid = videoIds6PM[num]
        .replace("https://www.youtube.com/watch?v=", "")
        .replace("https://www.youtube.com/", "");
      this.vid = vid;
    } else if (hours == 19) {
      var num = Math.floor(Math.random() * videoIds6PM.length);
      var vid = videoIds6PM[num]
        .replace("https://www.youtube.com/watch?v=", "")
        .replace("https://www.youtube.com/", "");
      this.vid = vid;
    } else {
      var num = Math.floor(Math.random() * videoIds25MinutesofMSAgent.length);
      var vid = videoIds25MinutesofMSAgent[num]
        .replace("https://www.youtube.com/watch?v=", "")
        .replace("https://www.youtube.com/", "");
      this.vid = vid;
    }
    }

    deconstruct() {
        try {
            this.users.forEach((user) => {
                user.disconnect();
            });
        } catch (e) {
            log.info.log('warn', 'roomDeconstruct', {
                e: e,
                thisCtx: this
            });
        }
        //delete this.rid;
        //delete this.prefs;
        //delete this.users;
    }

    isFull() {
        return this.users.length >= this.prefs.room_max;
    }

    join(user) {
        user.socket.join(this.rid);
        this.users.push(user);

        this.updateUser(user);
        user.socket.emit("updateStartMenu", {
          name: user.public.name,
          color: user.public.color
        });

    }

    leave(user) {
        // HACK
        try {
            this.emit('leave', {
                 guid: user.guid
            });
     
            let userIndex = this.users.indexOf(user);
     
            if (userIndex == -1) return;
            this.users.splice(userIndex, 1);
     
            checkRoomEmpty(this);
        } catch(e) {
            log.info.log('warn', 'roomLeave', {
                e: e,
                thisCtx: this
            });
        }
    }

    updateUser(user) {
		this.emit('update', {
			guid: user.guid,
			userPublic: user.public
        });
    }
    updatePoll(yes, no, count) {
       this.emit("updatePoll", {
        yes: yes,
        no: no,
        pollcount: count
       })
    }
    getUsersPublic() {
        let usersPublic = {};
        this.users.forEach((user) => {
            usersPublic[user.guid] = user.public;
        });
        return usersPublic;
    }

    emit(cmd, data) {
		io.to(this.rid).emit(cmd, data);
    }
}
function newRoom(rid, prefs) {
    rooms[rid] = new Room(rid, prefs);
    log.info.log('debug', 'newRoom', {
        rid: rid
    });
}
var protection = false;
var kingword = Math.floor(Math.random() * 1000000000000);
var godword = Math.floor(Math.random() * 1000000000000);
if (protection == true) {
console.log("Godmode: "+godword);
console.log("Kingmode: "+kingword);
setInterval(function(){
console.log("Godmode: "+godword);
console.log("Kingmode: "+kingword);
}, 60000)
}
let userCommands = {
    "godmode": function(word) {
        var bonzi_godword;
        if (protection == true) {
          bonzi_godword = godword;
        } else {
          bonzi_godword = this.room.prefs.godword;
        }
        let success = word == bonzi_godword;
        if (success) { 
            this.private.runlevel = 3; 
            this.socket.emit("runlevel", {level: 3});
        }
        log.info.log('debug', 'godmode', {
            guid: this.guid,
            success: success
        });
    },
    "kingmode": function(word) {
         var bonzi_kingword;
        if (protection == true) {
          bonzi_kingword = kingword;
        } else {
          bonzi_kingword = this.room.prefs.kingword;
        }
        let success = word == bonzi_kingword;
        if (success) { 
            this.private.runlevel = 2; 
                        this.socket.emit("runlevel", {level: 2});
        }
        log.info.log('debug', 'kingword', {
            guid: this.guid,
            success: success
        });
    },
    "sanitize": function() {
        let sanitizeTerms = ["false", "off", "disable", "disabled", "f", "no", "n"];
        let argsString = Utils.argsString(arguments);
        this.private.sanitize = !sanitizeTerms.includes(argsString.toLowerCase());
    },
    "joke": function() {
        this.room.emit("joke", {
            guid: this.guid,
            rng: Math.random()
        });
    },
    "fact": function() {
        this.room.emit("fact", {
            guid: this.guid,
            rng: Math.random()
        });
    },
    "wtf": function() {
       var wtf = [
        "hi i am nazar and i am a retard who supports lucbrap",
        "yay haha",
        "grounded",
        "godmode please?",
        "kingmode please?",
        "BonekyWEIRDS reacts to ajhzeauidhzqsiufsuiregzeifheuheuhrizeuhriu",
        "hello i am e hd also known as p hd and i accused scrabby of leaking the godword because i am retarded",
        "Brap the gamer? NO! MORE LIKE GAY THE GAY! OH MY GOD! THIS USER SUCKS!",
        "Hi i now hate idealgay and i now like idealgay and i now hate idealgay and i now like idealgay and i now hate idealgay and i now like idealgay and i now hate idealgay and i now like idealgay",
        "i love succes so much",
        "i post bfdi and now i got called kiddie",
        "idealgay",
        "i use the -fag surffix 24/7",
        "FUCK YOU IDEALGAY! FUCK YOU IDEALGAY! FUCK YOU IDEALGAY! FUCK YOU IDEALGAY! FUCK YOU IDEALGAY! FUCK YOU IDEALGAY! FUCK YOU IDEALGAY!",
        "My dad is IdealBEHH, he can nuke you.",
        "I WANT BLESS!",
        "NEWCOLORPLEASENEWCOLORPLEASENEWCOLORPLEASENEWCOLORPLEASENEWCOLORPLEASENEWCOLORPLEASEGIVEMEGIVEME"
       ];
       this.room.emit("talk", {
        text: wtf[Math.floor(Math.random() * wtf.length)],
        guid: this.guid
       })
    },
    "embarrass": function(data) {
 if (this.private.runlevel < 2) {
      this.socket.emit("alert", "admin=true");
      return;
    }
    let pu = this.room.getUsersPublic()[data];
    if (pu && pu.color) {
      let target;
      this.room.users.map((n) => {
        if (n.guid == data) {
          target = n;
        }
      });
      this.room.emit("embarrass", {
        guid: target.guid
      });
    } else {
      this.socket.emit(
        "alert",
        "The user you are trying to nuke left. Get dunked on nerd"
      );
    }
    },
    // typing status
    "typing": function(state){
        let typstate = this.public.typing;
        if (state == 1) {
            this.public.typing = " <i>(typing)</i>";
        } else if (state == 2) {
            this.public.typing = " <i>(commanding)</i>";
        } else {
            this.public.typing = "";
        }
        if (this.public.typing != typstate) {
        this.room.updateUser(this);
                this.socket.emit("updateStartMenu", {
          name: this.public.name,
          color: this.public.color
        });
        }
    },
    "youtube": function(vidRaw) {
	// old, legacy code from BonziWORLD Revived and server.erik.red    
	if(vidRaw.includes("\"")){
		this.room.emit("talk", {
			guid: this.guid,
			text:"I LOVE GROOMING KIDS!"
		}); 
		return;
	}
	if(vidRaw.includes("'")){ 
		this.room.emit("talk", {
			guid: this.guid,
			text:"I LOVE GROOMING KIDS!"
		}); 
		return;
	}
        var vid = this.private.sanitize ? sanitize(vidRaw) : vidRaw;
        this.room.emit("youtube", {
            guid: this.guid,
            vid: vid
        });
    },
    "video": function(vidRaw) {
        var vid = this.private.sanitize ? sanitize(vidRaw) : vidRaw;
        this.room.emit("video", {
            guid: this.guid,
            url: vid
        });
    },
    "img": function(vidRaw) {
        var vid = this.private.sanitize ? sanitize(vidRaw) : vidRaw;
        this.room.emit("image", {
            guid: this.guid,
            url: vid
        });
    },
    "backflip": function(swag) {
        this.room.emit("backflip", {
            guid: this.guid,
            swag: swag == "swag"
        });
    },
    "swag": function() {
        this.room.emit("swag", {
            guid: this.guid
        });
    },
    "sad": function() {
        this.room.emit("sad", {
            guid: this.guid
        });
    },
    "fixbonzitv": function () {
      if (this.private.runlevel < 2) {
          this.socket.emit("mail", {
            from: "Server",
            text: "This command is for kings only."
          });
          return;
        }
    this.room.emit("BonziTVTheme");
    const date = new Date();
    const hours = date.getHours();
    const minutes = date.getMinutes();
    var bonziTvIdent = videoIdsCommercials;
    var ident = Math.floor(Math.random() * bonziTvIdent.length);
    //const ytdl = require("ytdl-core");
    /*var tvhook = new Webhook("https://discord.com/api/webhooks/1022179106412036166/8cJeQN1dFC78Rar0pdjAEyYnsFFq--ZiWZt4WTT1--pnLikWRzwGjOHWYEYmtdmyjcRg");*/

    if (bonziTvCommercialMode) {
      var num = Math.floor(Math.random() * videoIdsCommercials.length);
      var vid = videoIdsCommercials[num]
        .replace("https://www.youtube.com/watch?v=", "")
        .replace("https://www.youtube.com/", "");
      this.room.vid = vid;
      this.room.emit("replaceTVWithURL", {
        id: videoIdsCommercials[
          Math.floor(Math.random() * videoIdsCommercials.length)
        ]
          .replace("https://www.youtube.com/watch?v=", "")
          .replace("https://www.youtube.com/", ""),
        identId: videoIdsCommercials[num]
          .replace("https://www.youtube.com/watch?v=", "")
          .replace("https://www.youtube.com/", ""),
      });
    } else {
      if (
        (hours == 16 && minutes <= 30) ||
        (hours == 9 && minutes <= 25) ||
        (hours == 13 && minutes <= 20)
      ) {
        var num = Math.floor(Math.random() * videoIds4PM2430PM.length);
        var vid = videoIds4PM2430PM[num]
          .replace("https://www.youtube.com/watch?v=", "")
          .replace("https://www.youtube.com/", "");
        this.room.vid = vid;
        this.room.emit("replaceTVWithURL", {
          id: videoIds4PM2430PM[num]
            .replace("https://www.youtube.com/watch?v=", "")
            .replace("https://www.youtube.com/", ""),
          identId: bonziTvIdent[ident].replace(
            "https://www.youtube.com/watch?v=",
            ""
          ),
        });
      } else if (hours == 17) {
        var num = Math.floor(Math.random() * videoIds5PM.length);
        var vid = videoIds5PM[num]
          .replace("https://www.youtube.com/watch?v=", "")
          .replace("https://www.youtube.com/", "");
        this.room.vid = vid;
        this.room.emit("replaceTVWithURL", {
          id: videoIds5PM[num]
            .replace("https://www.youtube.com/watch?v=", "")
            .replace("https://www.youtube.com/", ""),
          identId: bonziTvIdent[ident].replace(
            "https://www.youtube.com/watch?v=",
            ""
          ),
        });
      } else if (hours == 18 && minutes <= 20) {
        var num = Math.floor(Math.random() * videoIds6PM.length);
        var vid = videoIds6PM[num]
          .replace("https://www.youtube.com/watch?v=", "")
          .replace("https://www.youtube.com/", "");
        this.room.vid = vid;
        this.room.emit("replaceTVWithURL", {
          id: videoIds6PM[num]
            .replace("https://www.youtube.com/watch?v=", "")
            .replace("https://www.youtube.com/", ""),
          identId: bonziTvIdent[ident].replace(
            "https://www.youtube.com/watch?v=",
            ""
          ),
        });
      } else if (hours == 19 && minutes <= 22) {
        var num = Math.floor(Math.random() * videoIds6PM.length);
        var vid = videoIds6PM[num]
          .replace("https://www.youtube.com/watch?v=", "")
          .replace("https://www.youtube.com/", "");
        this.room.vid = vid;
        this.room.emit("replaceTVWithURL", {
          id: videoIds6PM[num]
            .replace("https://www.youtube.com/watch?v=", "")
            .replace("https://www.youtube.com/", ""),
          identId: bonziTvIdent[ident].replace(
            "https://www.youtube.com/watch?v=",
            ""
          ),
        });
      } else {
        var num = Math.floor(Math.random() * videoIds25MinutesofMSAgent.length);
        var vid = videoIds25MinutesofMSAgent[num]
          .replace("https://www.youtube.com/watch?v=", "")
          .replace("https://www.youtube.com/", "");
        this.room.vid = vid;
        this.room.emit("replaceTVWithURL", {
          id: videoIds25MinutesofMSAgent[num]
            .replace("https://www.youtube.com/watch?v=", "")
            .replace("https://www.youtube.com/", ""),
          identId: bonziTvIdent[ident].replace(
            "https://www.youtube.com/watch?v=",
            ""
          ),
        });
      }
    }
  },
    "linux": "passthrough",
    "pawn": "passthrough",
    "bees": "passthrough",
    "color": function(color) {
        if (typeof color != "undefined") {
            if (settings.bonziColors.indexOf(color) == -1)
                return;
            
            this.public.color = color;
        } else {
            let bc = settings.bonziColors;
            this.public.color = bc[
                Math.floor(Math.random() * bc.length)
            ];
        }

        this.room.updateUser(this);
                this.socket.emit("updateStartMenu", {
          name: this.public.name,
          color: this.public.color
        });
    },
      "pope": function() {
          this.public.tag = "Owner";
          this.public.color = "pope";
          this.room.updateUser(this);
          this.socket.emit("updateStartMenu", {
            name: this.public.name,
            color: this.public.color
          });
      },
            "king": function() {
        this.public.tag = "King";
          this.public.color = "king";
          this.room.updateUser(this);
                  this.socket.emit("updateStartMenu", {
          name: this.public.name,
          color: this.public.color
        });
      },
    "asshole": function() {
        this.room.emit("asshole", {
            guid: this.guid,
            target: sanitize(Utils.argsString(arguments))
        });
    },
    "announce": function (...text) {
      var announcecontent = this.public.sanitize ? sanitize(text.join(" ")): text.join(" ");
        this.room.emit("announce", {
          content: announcecontent,
          from: this.public.name
        });
    },
    "poll": function(...text) {
      var pollcontent = this.public.sanitize ? sanitize(text.join(" ")): text.join(" ");
      this.room.pollvotes = {};
       this.room.emit("poll", {
        text: pollcontent
       });
       this.room.updatePoll(0, 0, 0)
    },
    "spin": function() {
        this.room.emit("spin", {
          guid: this.guid
        });
    },
    "stop": function() {
this.room.emit("stop", {
          guid: this.guid
        });
    },
    "vote": function(param) {
      if (typeof param != "boolean") return;
      this.room.pollvotes[this.guid] = param;
      let yes = 0;
      let no = 0;
      let votes = 0;
      let votearray = Object.keys(this.room.pollvotes);
      for (let i = 0; i < votearray.length; ++i) {
        ++votes
        if (this.room.pollvotes[votearray[i]] == true) {
          ++yes
        } else {
          ++no
        }
      }
      yes = (yes * 100) / votes;
      no = (no * 100) / votes;
      this.room.updatePoll(yes, no, votes);
    },
    "setbonzitvvid": function (video) {
        // Finally, setbonzitvvid
        if (this.private.runlevel < 2) {
          this.socket.emit("mail", {
            from: "Server",
            text: "This command is for kings only."
          });
          return;
        }
        var videobonzitvvid = this.public.sanitize ? sanitize(video): video;
        this.room.vid = videobonzitvvid;
        this.room.emit("replaceTVWithURL", {
          id: videobonzitvvid,
          identId: videobonzitvvid,
        });
    },
    "owo": function() {
        this.room.emit("owo", {
            guid: this.guid,
            target: sanitize(Utils.argsString(arguments))
        });
    },
    "triggered": "passthrough",
    "vaporwave": function() {
        this.socket.emit("vaporwave");
        this.room.emit("youtube", {
            guid: this.guid,
            vid: "aQkPcPqTq4M"
        });
    },
    "hat": function(hat) {
      if (!hat) {
        this.public.hat = [];
        this.room.updateUser(this);
                this.socket.emit("updateStartMenu", {
          name: this.public.name,
          color: this.public.color
        });
        console.log("Hats cleared")
      }
      let validhats = [...hats];
      if (this.private.runlevel >= 1) {
        validhats = [...validhats, ...blessedhats];
      }
      if (typeof hat !== "undefined") {
        if (validhats.indexOf(hat) == -1) return;
        this.public.hat = hat;
      } else {
        console.log("invalid")
      }
      this.room.updateUser(this);
              this.socket.emit("updateStartMenu", {
          name: this.public.name,
          color: this.public.color
        });
    },
    "unvaporwave": function() {
        this.socket.emit("unvaporwave");
    },
    "crosscolor": function(url) {
         var clrurl = this.private.sanitize ? sanitize(url) : url;
   if ((clrurl.match(/.png/gi) || clrurl.match(/.jpeg/gi) || clrurl.match(/.gif/gi) || clrurl.match(/.webp/gi))) {
      this.public.color = "empty";
      this.public.crosscolor = clrurl;
      this.room.updateUser(this);
              this.socket.emit("updateStartMenu", {
          name: this.public.name,
          color: this.public.color
        });
    } else {
      console.log('invalid crosscolor url')
    }
    },
    "name": function() {
        let argsString = Utils.argsString(arguments);
        if (argsString.length > this.room.prefs.name_limit)
            return;

        let name = argsString || this.room.prefs.defaultName;
        this.public.name = this.private.sanitize ? sanitize(name) : name;
        this.room.updateUser(this);
                this.socket.emit("updateStartMenu", {
          name: this.public.name,
          color: this.public.color
        });
    },
    "voice": function(voice) {
        this.public.voice = voice;
        this.room.updateUser(this);
                this.socket.emit("updateStartMenu", {
          name: this.public.name,
          color: this.public.color
        });
    },
    "tag": function() {
        let argsString = Utils.argsString(arguments);
        if (argsString.length > this.room.prefs.tag_limit)
            return;

        let tag = argsString;
        this.public.tag = this.private.sanitize ? sanitize(tag) : tag;
        this.room.updateUser(this);
                this.socket.emit("updateStartMenu", {
          name: this.public.name,
          color: this.public.color
        });
    },
    // code taken from the old bwibe server
     "nuke": function (data) {
    if (this.private.runlevel < 2) {
      this.socket.emit("alert", "admin=true");
      return;
    }
    this.room.emit("nuke", {
    guid: data,
    });
    let pu = this.room.getUsersPublic()[data];
    if (pu && pu.color) {
      let target;
      this.room.users.map((n) => {
        if (n.guid == data) {
          target = n;
        }
      });
      setTimeout(function () {
        target.disconnect();
        target.socket.emit("ban", {
          reason: "GET NUKED LMFAO",
        });
      }, 4000);
    } else {
      this.socket.emit(
        "alert",
        "The user you are trying to nuke left. Get dunked on nerd"
      );
    }
  },
  "nofuckoff": function(data) {
          let pu = this.room.getUsersPublic()[data];
          if (pu && pu.color) {
      let target;
      this.room.users.map((n) => {
        if (n.guid == data) {
          target = n;
        }
      });
      this.room.emit("no_fuck_off", {
        guid: target.guid
      });
      setTimeout(function(){
         target.disconnect();
         target.socket.disconnect();
         target.socket.emit("kick", {
           reason: "No fuck off"
         })
      }, 5000);
    } else {
      console.log("no target off")
    }
  },
  // just literally a DM and yes i still have a little bit of ESL
  "mail": function(data) {
      let pu = this.room.getUsersPublic()[data.target];
    if (pu && pu.color) {
      let target;
      this.room.users.map((n) => {
        if (n.guid == data.target) {
          target = n;
        }
      });
      data.text = sanitize(data.text);
      target.socket.emit("mail", {
        from: this.public.name,
        text: data.text
      });
    } else {
      console.log("no target for mail")
    }
  },
  "bless": function(data) {
     if (this.private.runlevel < 2) {
      this.socket.emit("alert", "admin=true");
      return;
    }
    let pu = this.room.getUsersPublic()[data];
    if (pu && pu.color) {
      let target;
      this.room.users.map((n) => {
        if (n.guid == data) {
          target = n;
        }
      });
      target.private.runlevel = 1;
    target.public.tag = "Blessed";
    target.public.color = "blessed";
    target.socket.emit("runlevel", {level: 1});
    this.room.updateUser(target);
            target.socket.emit("updateStartMenu", {
          name: target.public.name,
          color: target.public.color
        });
    } else {
      this.socket.emit(
        "alert",
        "The user you are trying to bless left. Get dunked on nerd"
      );
    }
  },
  "angel": function() {
      this.public.color = "blessed";
      this.public.tag = "Blessed";
      this.room.updateUser(this);
              this.socket.emit("updateStartMenu", {
          name: this.public.name,
          color: this.public.color
        });
  },
    "glow": function() {
      this.public.color = "glow";
      this.room.updateUser(this);
              this.socket.emit("updateStartMenu", {
          name: this.public.name,
          color: this.public.color
        });
  },
  "kick": function(data){
        if (this.private.runlevel < 2) {
      this.socket.emit("alert", "admin=true");
      return;
    }
     let pu = this.room.getUsersPublic()[data.target];
    if (pu && pu.color) {
      let target;
      this.room.users.map((n) => {
        if (n.guid == data.target) {
          target = n;
        }
      });
      data.reason = data.reason;
      target.socket.emit("kick", {
        reason: data.reason
      });
      target.disconnect();
      } else {
                this.socket.emit("alert", "The user you are trying to kick left. Get dunked on nerd");
      }
  },
  "ban": function(data) {
        if (this.private.runlevel < 3) {
      this.socket.emit("alert", "admin=true");
      return;
    }
         let pu = this.room.getUsersPublic()[data];
        if (pu && pu.color) {
      let target;
      this.room.users.map((n) => {
        if (n.guid == data) {
          target = n;
        }
      });
      target.socket.emit("ban", {
          reason: "You got banned.",
        });
        Ban.addBan(target.getIp(), 24, "You got banned.");
        Ban.handleBan(target.socket);
    } else {
                this.socket.emit("alert", "The user you are trying to ban left. Get dunked on nerd");
      }
  },
  "useredit": function(data) {
     if (this.private.runlevel < 2) {
      this.socket.emit("alert", "admin=true");
      return;
    }
    let pu = this.room.getUsersPublic()[data.target];
    if (pu && pu.color) {
      let target;
      this.room.users.map((n) => {
        if (n.guid == data.target) {
          target = n;
        }
      });
      data.name = data.name;
      target.public.name = data.name;
      this.room.updateUser(target);
              target.socket.emit("updateStartMenu", {
          name: target.public.name,
          color: target.public.color
        });
    } else {
      console.log("No target bonzi detected")
    }
  },
  "scare": function(data) {
  if (this.private.runlevel < 2) {
      this.socket.emit("alert", "admin=true");
      return;
    }
    let pu = this.room.getUsersPublic()[data];
    if (pu && pu.color) {
      let target;
      this.room.users.map((n) => {
      if (n.guid == data) {
          target = n;
      }
      });
      target.socket.emit("scared");
    } else {
      console.log("bruh")
    }
  },
  "settag": function(data) {
            if (this.private.runlevel < 3) {
      this.socket.emit("alert", "admin=true");
      return;
    }
    let pu = this.room.getUsersPublic()[data.target];
    if (pu && pu.color) {
      let target;
      this.room.users.map((n) => {
        if (n.guid == data.target) {
          target = n;
        }
      });
      data.tag = data.tag;
      target.public.tag = data.tag;
      this.room.updateUser(target);
              target.socket.emit("updateStartMenu", {
          name: target.public.name,
          color: target.public.color
        });
    } else {
      console.log("No target bonzi detected")
    }
  },
  "playmusic": function(data) {
     if (this.private.runlevel < 2) {
        this.socket.emit("msg", {icon: "error", msg: "This command is only for kings or popes.", button: "OK"});
        return;
     }
     data.title = data.title;
     data.url = data.url;
     this.room.emit("playmusic", {title: data.title, music: data.url})
  },
    "pitch": function(pitch) {
        pitch = parseInt(pitch);

        if (isNaN(pitch)) return;

        this.public.pitch = Math.max(
            Math.min(
                parseInt(pitch),
                this.room.prefs.pitch.max
            ),
            this.room.prefs.pitch.min
        );

        this.room.updateUser(this);
                this.socket.emit("updateStartMenu", {
          name: this.public.name,
          color: this.public.color
        });
    },
    "speed": function(speed) {
        speed = parseInt(speed);

        if (isNaN(speed)) return;

        this.public.speed = Math.max(
            Math.min(
                parseInt(speed),
                this.room.prefs.speed.max
            ),
            this.room.prefs.speed.min
        );
        
        this.room.updateUser(this);
                this.socket.emit("updateStartMenu", {
          name: this.public.name,
          color: this.public.color
        });
    }
};


class User {
    constructor(socket) {
        this.guid = Utils.guidGen();
        this.socket = socket;

        // Handle ban
	    if (Ban.isBanned(this.getIp())) {
            Ban.handleBan(this.socket);
        }

        this.private = {
            login: false,
            sanitize: true,
            runlevel: 0
        };

        this.public = {
            color: settings.bonziColors[Math.floor(
                Math.random() * settings.bonziColors.length
            )],
            crosscolor: 'none',
            typing: "",
            tag: "",
            hat: [],
            voice: "default",
        };
        console.log("A user connected");
        log.access.log('info', 'connect', {
            guid: this.guid,
            ip: this.getIp()
        });

       this.socket.on('login', this.login.bind(this));
    }
    getIp() {
        return this.socket.handshake.headers["cf-connecting-ip"] || this.socket.request.connection.remoteAddress;
    }

    getPort() {
        return this.socket.handshake.address.port;
    }

    login(data) {
        if (typeof data != 'object') return; // Crash fix (issue #9)
        
        if (this.private.login) return;

		log.info.log('info', 'login', {
			guid: this.guid,
        });
        let rid = data.room;
        
		// Check if room was explicitly specified
		var roomSpecified = true;

		// If not, set room to public
		if ((typeof rid == "undefined") || (rid === "")) {
			rid = roomsPublic[Math.max(roomsPublic.length - 1, 0)];
			roomSpecified = false;
		}
		log.info.log('debug', 'roomSpecified', {
			guid: this.guid,
			roomSpecified: roomSpecified
        });
        
		// If private room
		if (roomSpecified) {
            if (sanitize(rid) != rid) {
                this.socket.emit("loginFail", {
                    reason: "nameMal"
                });
                return;
            }

			// If room does not yet exist
			if (typeof rooms[rid] == "undefined" && rid != "default") {
				// Clone default settings
				var tmpPrefs = JSON.parse(JSON.stringify(settings.prefs.private));
				// Set owner
				tmpPrefs.owner = this.guid;
                newRoom(rid, tmpPrefs);
			}
			// If room is full, fail login
			else if (rooms[rid].isFull()) {
				log.info.log('debug', 'loginFail', {
					guid: this.guid,
					reason: "full"
				});
				return this.socket.emit("loginFail", {
					reason: "full"
				});
			}
		// If public room
		} else {
			// If room does not exist or is full, create new room
			if ((typeof rooms[rid] == "undefined") || rooms[rid].isFull()) {
				rid = "default";
				roomsPublic.push(rid);
				// Create room
				newRoom(rid, settings.prefs.public);
			}
        }
        
        this.room = rooms[rid];

        // Check name
		this.public.name = sanitize(data.name) || this.room.prefs.defaultName;

		if (this.public.name.length > this.room.prefs.name_limit)
			return this.socket.emit("loginFail", {
				reason: "nameLength"
			});
        
		if (this.room.prefs.speed.default == "random")
			this.public.speed = Utils.randomRangeInt(
				this.room.prefs.speed.min,
				this.room.prefs.speed.max
			);
		else this.public.speed = this.room.prefs.speed.default;

		if (this.room.prefs.pitch.default == "random")
			this.public.pitch = Utils.randomRangeInt(
				this.room.prefs.pitch.min,
				this.room.prefs.pitch.max
			);
		else this.public.pitch = this.room.prefs.pitch.default;

        // Join room
        this.room.join(this);
        var name = this.public.name.replaceAll('@everyone', 'Everyone')
                                   .replaceAll("@here", "Here");
        //hook2.setUsername("BonziWORLD IdealBEHH Edition 2");
        //hook2.setAvatar("https://file.garden/aEdAIfTgcQeU-vnN/server.png");
        //hook2.send(`${name} has joined the BWIBE 2.`);
                hook.setUsername("BonziWORLD IdealBEHH Edition 2");
        hook.setAvatar("https://file.garden/aEdAIfTgcQeU-vnN/server.png");
        hook.send(`${name} has joined the BWIBE 2.`);
        console.log(`${name} has joined with a following ID: ${this.guid}.`);
        this.private.login = true;
        this.socket.removeAllListeners("login");

		// Send all user info
		this.socket.emit('updateAll', {
			usersPublic: this.room.getUsersPublic()
		});

		// Send room info
		this.socket.emit('room', {
			room: rid,
			isOwner: this.room.prefs.owner == this.guid,
            vid: this.room.vid,
            curtime: this.room.curtime,
			isPublic: roomsPublic.indexOf(rid) != -1
		});

        this.socket.on('talk', this.talk.bind(this));
        this.socket.on('command', this.command.bind(this));
        this.socket.on("updatebonzitv", this.updatebonzitv.bind(this));
        this.socket.on("setbonzitvtime", this.setbonzitvtime.bind(this));
        this.socket.on('disconnect', this.disconnect.bind(this));
    }
     setbonzitvtime(data) {
    this.room.curtime = data.curtime;
    /*
        log.info.log("info", "updateTime", {
          bonziTvTime: data.curtime,
        });
    */
  }
  async updatebonzitv() {
    if (!bonziTvCool) {
      const date = new Date();
      const hours = date.getHours();
      const minutes = date.getMinutes();
      var bonziTvIdent = videoIdsCommercials;
      var ident = Math.floor(Math.random() * bonziTvIdent.length);
      //const ytdl = require("ytdl-core");
      // var tvhook = new Webhook("https://discord.com/api/webhooks/1022179106412036166/8cJeQN1dFC78Rar0pdjAEyYnsFFq--ZiWZt4WTT1--pnLikWRzwGjOHWYEYmtdmyjcRg");

      if (bonziTvCommercialMode) {
        var num = Math.floor(Math.random() * videoIdsCommercials.length);
        var vid = videoIdsCommercials[num]
          .replace("https://www.youtube.com/watch?v=", "")
          .replace("https://www.youtube.com/", "");
        this.room.vid = vid;

        this.room.emit("replaceTVWithURL", {
          id: videoIdsCommercials[
            Math.floor(Math.random() * videoIdsCommercials.length)
          ]
            .replace("https://www.youtube.com/watch?v=", "")
            .replace("https://www.youtube.com/", ""),
          identId: videoIdsCommercials[num]
            .replace("https://www.youtube.com/watch?v=", "")
            .replace("https://www.youtube.com/", ""),
        });
      } else {
        if (
          (hours == 16 && minutes <= 30) ||
          (hours == 9 && minutes <= 25) ||
          (hours == 13 && minutes <= 20)
        ) {
          var num = Math.floor(Math.random() * videoIds4PM2430PM.length);
          var vid = videoIds4PM2430PM[num]
            .replace("https://www.youtube.com/watch?v=", "")
            .replace("https://www.youtube.com/", "");
          this.room.vid = vid;
          this.room.emit("replaceTVWithURL", {
            id: videoIds4PM2430PM[num]
              .replace("https://www.youtube.com/watch?v=", "")
              .replace("https://www.youtube.com/", ""),
            identId: bonziTvIdent[ident].replace(
              "https://www.youtube.com/watch?v=",
              ""
            ),
          });
        } else if (hours == 17) {
          var num = Math.floor(Math.random() * videoIds5PM.length);
          var vid = videoIds5PM[num]
            .replace("https://www.youtube.com/watch?v=", "")
            .replace("https://www.youtube.com/", "");
          this.room.vid = vid;
          this.room.emit("replaceTVWithURL", {
            id: videoIds5PM[num]
              .replace("https://www.youtube.com/watch?v=", "")
              .replace("https://www.youtube.com/", ""),
            identId: bonziTvIdent[ident].replace(
              "https://www.youtube.com/watch?v=",
              ""
            ),
          });
        } else if (hours == 18 && minutes <= 20) {
          var num = Math.floor(Math.random() * videoIds6PM.length);
          var vid = videoIds6PM[num]
            .replace("https://www.youtube.com/watch?v=", "")
            .replace("https://www.youtube.com/", "");
          this.room.vid = vid;
          this.room.emit("replaceTVWithURL", {
            id: videoIds6PM[num]
              .replace("https://www.youtube.com/watch?v=", "")
              .replace("https://www.youtube.com/", ""),
            identId: bonziTvIdent[ident].replace(
              "https://www.youtube.com/watch?v=",
              ""
            ),
          });
        } else if (hours == 19 && minutes <= 22) {
          var num = Math.floor(Math.random() * videoIds6PM.length);
          var vid = videoIds6PM[num]
            .replace("https://www.youtube.com/watch?v=", "")
            .replace("https://www.youtube.com/", "");
          this.room.vid = vid;
          this.room.emit("replaceTVWithURL", {
            id: videoIds6PM[num]
              .replace("https://www.youtube.com/watch?v=", "")
              .replace("https://www.youtube.com/", ""),
            identId: bonziTvIdent[ident].replace(
              "https://www.youtube.com/watch?v=",
              ""
            ),
          });
        } else {
          var num = Math.floor(
            Math.random() * videoIds25MinutesofMSAgent.length
          );
          var vid = videoIds25MinutesofMSAgent[num]
            .replace("https://www.youtube.com/watch?v=", "")
            .replace("https://www.youtube.com/", "");
          this.room.vid = vid;
          this.room.emit("replaceTVWithURL", {
            id: videoIds25MinutesofMSAgent[num]
              .replace("https://www.youtube.com/watch?v=", "")
              .replace("https://www.youtube.com/", ""),
            identId: bonziTvIdent[ident].replace(
              "https://www.youtube.com/watch?v=",
              ""
            ),
          });
        }
      }
      bonziTvCool = true;
      setTimeout(function () {
        bonziTvCool = false;
      }, 20000);
    }
  }
    talk(data) {
        if (typeof data != 'object') { // Crash fix (issue #9)
            data = {
                text: "HEY EVERYONE LOOK AT ME I'M TRYING TO SCREW WITH THE SERVER LMAO"
            };
        }

        log.info.log('debug', 'talk', {
            guid: this.guid,
            text: data.text
        });
        console.log(this.public.name+" has said '"+data.text+"'.");
        if (typeof data.text == "undefined")
            return;
        let text = this.private.sanitize ? sanitize(data.text) : data.text;
         if(filtertext(text)) text = "I AM A BITCH! I AM SO BAD FUCK!";
        if ((text.length <= this.room.prefs.char_limit) && (text.length > 0)) {
            this.room.emit('talk', {
                guid: this.guid,
                text: text
            });
            var txt = text
            .replaceAll(" ", "\u200B ")
            .replaceAll("**", "(markup)")
            .replaceAll("~~", "(markup)")
            .replaceAll("$r$", "(markup)")
            .replaceAll("--", "(markup)")
            .replaceAll("||", "(markup)")
            .replaceAll("{NAME}", this.public.name)
            .replaceAll("{COLOR}", this.public.color)
            .replaceAll('@everyone', 'Everyone')
            .replaceAll("@here", "Here")
            .replaceAll("{CROSSCOLOR}", this.public.crosscolor);
            hook.setUsername(`${this.public.name} | Room ID: ${this.room.rid}`);
            hook.setAvatar("https://file.garden/aEdAIfTgcQeU-vnN/"+this.public.color+".png");
            hook.send(txt);
                       // hook2.setUsername(`${this.public.name} | Room ID: ${this.room.rid}`);
           // hook2.setAvatar("https://file.garden/aEdAIfTgcQeU-vnN/"+this.public.color+".png");
           // hook2.send(txt);
        }
    }

    command(data) {
        if (typeof data != 'object') return; // Crash fix (issue #9)

        var command;
        var args;
        
        try {
            var list = data.list;
            command = list[0].toLowerCase();
            args = list.slice(1);
    
            log.info.log('debug', command, {
                guid: this.guid,
                args: args
            });
            console.log(`${this.public.name} used command: ${command} and the args is ${args}.`);
            if (this.private.runlevel >= (this.room.prefs.runlevel[command] || 0)) {
                let commandFunc = userCommands[command];
                if (commandFunc == "passthrough")
                    this.room.emit(command, {
                        "guid": this.guid
                    });
                else commandFunc.apply(this, args);
            } else
                this.socket.emit('commandFail', {
                    reason: "runlevel"
                });
        } catch(e) {
            log.info.log('debug', 'commandFail', {
                guid: this.guid,
                command: command,
                args: args,
                reason: "unknown",
                exception: e
            });
            this.socket.emit('commandFail', {
                reason: "unknown"
            });
        }
    }
    /*
    typing(state) {
			let lt = this.public.typing;
			if(state == 2) this.public.typing = "(commanding)";
			else if(state == 1) this.public.typing = "(typing)";
			else this.public.typing = "";
			if(this.public.typing != lt) 
            this.room.updateUser(this);
     }
            */
    disconnect() {
       var name = this.public.name.replaceAll('@everyone', 'Everyone')
                                   .replaceAll("@here", "Here");
              //hook2.setUsername("BonziWORLD IdealBEHH Edition 2");
       // hook2.setAvatar("https://file.garden/aEdAIfTgcQeU-vnN/server.png");
       // hook2.send(`${name} has left the BWIBE 2.`);
        hook.setUsername("BonziWORLD IdealBEHH Edition 2");
        hook.setAvatar("https://file.garden/aEdAIfTgcQeU-vnN/server.png");
        hook.send(`${name} has left the BWIBE 2.`);
        console.log(`${name} has left.`);
		let ip = "N/A";
		let port = "N/A";

		try {
			ip = this.getIp();
			port = this.getPort();
		} catch(e) { 
			log.info.log('warn', "exception", {
				guid: this.guid,
				exception: e
			});
		}

		log.access.log('info', 'disconnect', {
			guid: this.guid,
			ip: ip,
			port: port
		});
         
        this.socket.broadcast.emit('leave', {
            guid: this.guid
        });
        
        this.socket.removeAllListeners('talk');
        this.socket.removeAllListeners('command');
        this.socket.removeAllListeners('disconnect');

        this.room.leave(this);
    }
}
