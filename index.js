// ========================================================================
// Server init
// ========================================================================

// Filesystem reading functions
const fs = require('fs-extra');

// Load settings
try {
	stats = fs.lstatSync('./json/config.json');
} catch (e) {
	// If settings do not yet exist
	if (e.code == "ENOENT") {
		try {
			fs.copySync(
				'./json/config.example.json',
				'./json/config.json'
			);
			console.log("Created new settings file.");
		} catch(e) {
			console.log(e);
			throw "Could not create new settings file.";
		}
	// Else, there was a misc error (permissions?)
	} else {
		console.log(e);
		throw "Could not read 'config.json'.";
	}
}

// Load settings into memory
const settings = require("./json/config.json");

// Setup basic express server
var express = require('express');
var app = express();
if (settings.express.serveStatic)
	app.use(express.static('./client/bzw/'));
var server = require('http').createServer(app);

// Init socket.io
var io = require('socket.io')(server);
var port = process.env.PORT || settings.port;

exports.io = io;

// Init sanitize-html
var sanitize = require('sanitize-html');

// Init winston loggers (hi there)
const Log = require('./log.js');
Log.init();
const log = Log.log;

// Load ban list
const Ban = require('./ban.js');
Ban.init();
var https = require("https");
app.get('/voiceforge', function(req, res) {
  if (req.query.text && req.query.voice) {
    var random = Math.random();
    const q = new URLSearchParams({
      msg: req.query.text,
      voice: req.query.voice,
      email: "null"
    }).toString();

    https.get({
      hostname: "api.voiceforge.com",
      path: `/swift_engine?${q}`,
      headers: {
        "User-Agent": "just_audio/2.7.0 (Linux;Android 11) ExoPlayerLib/2.15.0",
        "HTTP_X_API_KEY": "8b3f76a8539",
        "Accept-Encoding": "identity",
        "Icy-Metadata": "1",
      }
    }, async (r) => {
      r.pipe(res);
    });
  }
  return res.writeHead(200, {
    'Content-Type': 'audio/wav'
  });
});
// Start actually listening
server.listen(port, function () {
	console.log(
		" Welcome to BWIBE 2\n",
		"Where you can chat, watch BonziTV (Now as a toggle), and more!\n",
		"------------------<{ Ports }>------------------\n",
		"Server listening at port " + port+"\n",
		"------------------<{ Logs }>------------------"
	);
});
app.use(express.static(__dirname + '/public'));

// ========================================================================
// Banning functions
// ========================================================================

// ========================================================================
// Helper functions
// ========================================================================

const Utils = require("./utils.js")

// ========================================================================
// The BonziCORE
// ========================================================================

const core = require("./core.js");
core.beat();

// Console commands
const Console = require('./console.js');
Console.listen();