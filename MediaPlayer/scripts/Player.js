/** Player.js for Meteor Media Player.
 * @copyright: (C) 2017 Ross Metcalf in cooperation with Vancouver Film School. All Rights Reserved.
 * @author: Ross Metcalf {@link mailto:pg09ross@vfs.com}
 * @version: 1.0.0
 * @summary: Main Music Player Singleton. Template from Scott Henshaw.
 */
'use strict';

const GLOW_DURATION = 200; // In miliseconds.
const VOL_ADJUST = 5;
const MAX_VOLUME = 100;

// Declare public player vairables.
let currentPlaylistID = 0;
let playlists = [];
let player = 0;
let menuShowing = false;

class Player {

  constructor() {
    this.getSongsFromServer( playlists.length );
    this.setupVolumeControls();
    this.volume = MAX_VOLUME / 2;
    this.muted = false;
    this.random = false;
  }

  refresh() {
    let parentID = "#opened-pl-list"
    $(parentID).empty();
    playlists[currentPlaylistID].Refresh(parentID);
  }

  setupVolumeControls() {
    let self = this;

    // Randomize button.
    $("#menu-icon").click(function() {
      event.preventDefault();
      // Show or hide the media player menu.
      if (menuShowing) {
        $("#menu-icon").removeClass("meteorOpened").addClass("meteorClosed");
        self.hideMenu();
      }
      else {
        $("#menu-icon").removeClass("meteorClosed").addClass("meteorOpened");
        self.showMenu();
      }
      menuShowing = !menuShowing;
    });

    // Lower volume button.
    $("#lower-volume").click(function() {
      event.preventDefault();
      if (self.volume >= 5) {
        self.volume -= VOL_ADJUST;
        setTimeout(function() {
          $("#lower-volume").removeClass("lowering").addClass("lower");
        }, GLOW_DURATION);
      }
      buzz.all().setVolume(self.volume);
      $("#lower-volume").removeClass("lower").addClass("lowering");
    });

    // Increase volume button.
    $("#raise-volume").click(function() {
      event.preventDefault();
      if (self.volume <= 95) {
        self.volume += VOL_ADJUST;
        setTimeout(function() {
          $("#raise-volume").removeClass("raising").addClass("raise");
        }, GLOW_DURATION);
      }
      buzz.all().setVolume(self.volume);
      $("#raise-volume").removeClass("raise").addClass("raising");
    });

    // Mute button.
    $("#mute-volume").click(function() {
      event.preventDefault();
      if (self.muted) {
        buzz.all().unmute();
        $("#mute-volume").removeClass("muted").addClass("mute");
      }
      else {
        buzz.all().mute();
        $("#mute-volume").removeClass("mute").addClass("muted");
      }
      self.muted = !self.muted;
    });

    // Randomize button.
    $("#random").click(function() {
      event.preventDefault();
      if (self.random) {
        $("#random").removeClass("random").addClass("randomize");
      }
      else {
        $("#random").removeClass("randomize").addClass("random");
      }
      self.random = !self.random;
    });
  }

  showMenu() {
    // Override this function in native app.
  }

  hideMenu() {
    // Override this function in native app.
  }

  getSongsFromServer( playlistID ) {
		let command = { "action" : "get_songs"};
		let request = $.param( command );
		$.post("server/", request)
			.then( (responseStr) => {
				let result = $.parseJSON( responseStr );
        let songCount = result["song_count"];
        let songList = result["song_array"];
        let playlist = new Playlist( playlistID, "Meteor Mix 01" );
        for (var i = 0; i < songCount; i++) {
          playlist.AddSong( songList[i] );
        }
        playlists[playlistID] = playlist;
        this.refresh();
			});
	}

  playNext() {
    playlists[currentPlaylistID].PlayNext( this.random );
  }
}

$(document).ready(function() {
  player = new Player();
});
