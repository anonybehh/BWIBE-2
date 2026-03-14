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
	app.use(express.static('./client/shutdown/'));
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

app.get('/ivona-eric', function(req, res) {
	if (req.query.text) {
					const body = new URLSearchParams({
						but1: req.query.text,
						butS: "0",
						butP: "0",
						butPauses: "0",
						butt0: "Submit",
					}).toString();
					const rq = https.request(
						{
							hostname: "readloud.net",
							path: "/english/american/3-male-voice-eric.html",
							method: "POST",
							headers: {
								"Content-Type": "application/x-www-form-urlencoded"
							}
						},
						(r) => {
							let buffers = [];
							r.on("error", (e) => console.error(e));
							r.on("data", (b) => buffers.push(b));
							r.on("end", () => {
								const html = Buffer.concat(buffers);
								const beg = html.indexOf("/tmp/");
								const end = html.indexOf("mp3", beg) + 3;
								const sub = html.subarray(beg, end).toString();
	
								https.get(`https://readloud.net${sub}`, async (r2) => {
									r2.pipe(res);
									return res.writeHead(200, {
									'Content-Type': 'audio/mp3'
									});
								});
							});
						}
					).on("error", (e) => console.error(e));
					rq.end(body);
	} else {
	  res.send("Hello World")
	}
  })
app.get('/ivona-eric', function(req, res) {
	if (req.query.text) {
					const body = new URLSearchParams({
						but1: req.query.text,
						butS: "0",
						butP: "0",
						butPauses: "0",
						butt0: "Submit",
					}).toString();
					const rq = https.request(
						{
							hostname: "readloud.net",
							path: "/english/american/3-male-voice-eric.html",
							method: "POST",
							headers: {
								"Content-Type": "application/x-www-form-urlencoded"
							}
						},
						(r) => {
							let buffers = [];
							r.on("error", (e) => console.error(e));
							r.on("data", (b) => buffers.push(b));
							r.on("end", () => {
								const html = Buffer.concat(buffers);
								const beg = html.indexOf("/tmp/");
								const end = html.indexOf("mp3", beg) + 3;
								const sub = html.subarray(beg, end).toString();
	
								https.get(`https://readloud.net${sub}`, async (r2) => {
									r2.pipe(res);
									return res.writeHead(200, {
									'Content-Type': 'audio/mp3'
									});
								});
							});
						}
					).on("error", (e) => console.error(e));
					rq.end(body);
	} else {
	  res.send("Hello World")
	}
  })
app.get('/oddcast-paul', function(req, res) {
	if (req.query.text) {
					const q = new URLSearchParams({
						EID: "3",
						LID: "1",
						VID: "2",
						TXT: req.query.text,
						EXT: "mp3",
						FNAME: "",
						ACC: "15679",
						SceneID: "2703396",
						HTTP_ERR: "",
					}).toString();
					https
						.get(
							{
								hostname: "cache-a.oddcast.com",
								path: `/tts/genB.php?${q}`,
								headers: {
									"Host": "cache-a.oddcast.com",
									"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:107.0) Gecko/20100101 Firefox/107.0",
									"Accept": "*/*",
									"Accept-Language": "en-US,en;q=0.5",
									"Accept-Encoding": "gzip, deflate, br",
									"Origin": "https://www.oddcast.com",
									"DNT": 1,
									"Connection": "keep-alive",
									"Referer": "https://www.oddcast.com/",
									"Sec-Fetch-Dest": "empty",
									"Sec-Fetch-Mode": "cors",
									"Sec-Fetch-Site": "same-site"
								}
							}, async (r) => {
								r.pipe(res);
							}
						);
	} else {
	  res.send("Hello World")
	}
  })
app.get('/oddcast-mike', function(req, res) {
	if (req.query.text) {
					const q = new URLSearchParams({
						EID: "1",
						LID: "1",
						VID: "2",
						TXT: req.query.text,
						EXT: "mp3",
						FNAME: "",
						ACC: "15679",
						SceneID: "2703396",
						HTTP_ERR: "",
					}).toString();
					https
						.get(
							{
								hostname: "cache-a.oddcast.com",
								path: `/tts/genB.php?${q}`,
								headers: {
									"Host": "cache-a.oddcast.com",
									"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:107.0) Gecko/20100101 Firefox/107.0",
									"Accept": "*/*",
									"Accept-Language": "en-US,en;q=0.5",
									"Accept-Encoding": "gzip, deflate, br",
									"Origin": "https://www.oddcast.com",
									"DNT": 1,
									"Connection": "keep-alive",
									"Referer": "https://www.oddcast.com/",
									"Sec-Fetch-Dest": "empty",
									"Sec-Fetch-Mode": "cors",
									"Sec-Fetch-Site": "same-site"
								}
							}, async (r) => {
								r.pipe(res);
							}
						);
	} else {
	  res.send("Hello World")
	}
  })
app.get('/oddcast-julie', function(req, res) {
	if (req.query.text) {
					const q = new URLSearchParams({
						EID: "3",
						LID: "1",
						VID: "3",
						TXT: req.query.text,
						EXT: "mp3",
						FNAME: "",
						ACC: "15679",
						SceneID: "2703396",
						HTTP_ERR: "",
					}).toString();
					https
						.get(
							{
								hostname: "cache-a.oddcast.com",
								path: `/tts/genB.php?${q}`,
								headers: {
									"Host": "cache-a.oddcast.com",
									"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:107.0) Gecko/20100101 Firefox/107.0",
									"Accept": "*/*",
									"Accept-Language": "en-US,en;q=0.5",
									"Accept-Encoding": "gzip, deflate, br",
									"Origin": "https://www.oddcast.com",
									"DNT": 1,
									"Connection": "keep-alive",
									"Referer": "https://www.oddcast.com/",
									"Sec-Fetch-Dest": "empty",
									"Sec-Fetch-Mode": "cors",
									"Sec-Fetch-Site": "same-site"
								}
							}, async (r) => {
								r.pipe(res);
							}
						);
	} else {
	  res.send("Hello World")
	}
  })

  app.get('/oddcast-ludoviko', function(req, res) {
	if (req.query.text) {
					const q = new URLSearchParams({
						EID: "2",
						LID: "31",
						VID: "1",
						TXT: req.query.text,
						EXT: "mp3",
						FNAME: "",
						ACC: "15679",
						SceneID: "2703396",
						HTTP_ERR: "",
					}).toString();
					https
						.get(
							{
								hostname: "cache-a.oddcast.com",
								path: `/tts/genB.php?${q}`,
								headers: {
									"Host": "cache-a.oddcast.com",
									"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:107.0) Gecko/20100101 Firefox/107.0",
									"Accept": "*/*",
									"Accept-Language": "en-US,en;q=0.5",
									"Accept-Encoding": "gzip, deflate, br",
									"Origin": "https://www.oddcast.com",
									"DNT": 1,
									"Connection": "keep-alive",
									"Referer": "https://www.oddcast.com/",
									"Sec-Fetch-Dest": "empty",
									"Sec-Fetch-Mode": "cors",
									"Sec-Fetch-Site": "same-site"
								}
							}, async (r) => {
								r.pipe(res);
							}
						);
	} else {
	  res.send("Hello World")
	}
  });
  app.get('/oddcast-nerd', function(req, res) {
	if (req.query.text) {
					const q = new URLSearchParams({
						EID: "6",
						LID: "1",
						VID: "17",
						TXT: req.query.text,
						EXT: "mp3",
						FNAME: "",
						ACC: "15679",
						SceneID: "2703396",
						HTTP_ERR: "",
					}).toString();
					https
						.get(
							{
								hostname: "cache-a.oddcast.com",
								path: `/tts/genB.php?${q}`,
								headers: {
									"Host": "cache-a.oddcast.com",
									"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:107.0) Gecko/20100101 Firefox/107.0",
									"Accept": "*/*",
									"Accept-Language": "en-US,en;q=0.5",
									"Accept-Encoding": "gzip, deflate, br",
									"Origin": "https://www.oddcast.com",
									"DNT": 1,
									"Connection": "keep-alive",
									"Referer": "https://www.oddcast.com/",
									"Sec-Fetch-Dest": "empty",
									"Sec-Fetch-Mode": "cors",
									"Sec-Fetch-Site": "same-site"
								}
							}, async (r) => {
								r.pipe(res);
							}
						);
	} else {
	  res.send("Hello World")
	}
  });
  app.get('/oddcast-tipsy', function(req, res) {
	if (req.query.text) {
					const q = new URLSearchParams({
						EID: "6",
						LID: "1",
						VID: "19",
						TXT: req.query.text,
						EXT: "mp3",
						FNAME: "",
						ACC: "15679",
						SceneID: "2703396",
						HTTP_ERR: "",
					}).toString();
					https
						.get(
							{
								hostname: "cache-a.oddcast.com",
								path: `/tts/genB.php?${q}`,
								headers: {
									"Host": "cache-a.oddcast.com",
									"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:107.0) Gecko/20100101 Firefox/107.0",
									"Accept": "*/*",
									"Accept-Language": "en-US,en;q=0.5",
									"Accept-Encoding": "gzip, deflate, br",
									"Origin": "https://www.oddcast.com",
									"DNT": 1,
									"Connection": "keep-alive",
									"Referer": "https://www.oddcast.com/",
									"Sec-Fetch-Dest": "empty",
									"Sec-Fetch-Mode": "cors",
									"Sec-Fetch-Site": "same-site"
								}
							}, async (r) => {
								r.pipe(res);
							}
						);
	} else {
	  res.send("Hello World")
	}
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