<!DOCTYPE html>
<!-- index.php for Meteor Media Player.
@copyright: (C) 2017 Ross Metcalf in cooperation with Vancouver Film School. All Rights Reserved.
@author: Ross Metcalf {@link mailto:pg09ross@vfs.com}
@version: 1.0.0
@summary: Music Player main index page. Template from Scott Henshaw.
-->

<html>
	<head>
	    <title>Meteor Media Player</title>
	    <link rel='stylesheet' href='css/style.css' type='text/css'>
	</head>

  <body>
        <!-- The Structure of your app is here - Box model blocks of area -->
        <section id='app-frame'>

					<div id='title-bar' class='title center'>
						<div id='menu-icon' class='button icon bar meteorClosed'></div>
						Meteor Media Player!
						<div id='lower-volume' class='button icon bar lower'></div>
						<div id='mute-volume' class='button icon bar mute'></div>
						<div id='raise-volume' class='button icon bar raise'></div>
						<div id='random' class='button icon bar randomize'></div>
					</div>

					<div id='opened-playlist' class='center container'>
						<div id='opened-pl-title'>
							<!-- Playlist's title go inside here. -->
						</div>
						<div id='opened-pl-list'>
							<!-- Playlist's songs go inside here. -->
						</div>

					</div>

        </section> <!-- app frame -->

        <section id="scripts">
					<!-- Load Libraries. -->
		    	<script src='lib/jquery-3.2.1.min.js' type='text/javascript'></script>
					<script src='lib/buzz.min.js' type='text/javascript'></script>

					<!-- Load Scripts in order. -->
					<script src='scripts/Song.js' type='text/javascript'></script>
					<script src='scripts/ListItem.js' type='text/javascript'></script>
					<script src='scripts/Playlist.js' type='text/javascript'></script>
					<script src='scripts/Player.js' type="text/javascript" defer></script>
        </section>
	  </body>
	</html>
