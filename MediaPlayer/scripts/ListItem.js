/** ListItem.js for Meteor Media Player.
 * @copyright: (C) 2017 Ross Metcalf in cooperation with Vancouver Film School. All Rights Reserved.
 * @author: Ross Metcalf {@link mailto:pg09ross@vfs.com}
 * @version: 1.0.0
 * @summary: List Item to populate a media list inside Player.
 */
'use strict';

class ListItem {

  constructor( songName, owningPlaylist, songIndex ) {
      this.name = songName.substring(0, songName.length - 4);
      this.owningPlaylist = owningPlaylist;
      this.song = new Song( this.name );
      this.songIndex = songIndex;

      this.id = "id-" + this.name;
      this.playID = "#" + this.id + "-play";
      this.pauseID = "#" + this.id + "-pause";
      this.loopID = "#" + this.id + "-loop";

      this.isPlaying = false;
      this.isLooping = false;

      this.markup =
      '<div id="' + this.id + '"       class="list-item row container inactive">' +
      '<div class="song-title">' + this.name + '</div>' +
      '<div id="' + this.id + '-play"  class="row icon bar play"></div>' +
      '<div id="' + this.id + '-pause" class="row icon bar pause"></div>' +
      '<div id="' + this.id + '-loop"  class="row icon bar loop"></div>' +
      '</div>';
  }

  Appear( parentID ) {
    $(parentID).append(this.markup);

    let self = this;
    $(this.playID).click(function() {
      event.preventDefault();
      self.song.Play( this.isLooping );
      self.isPlaying = true;
      self.TogglePlay();
    });

    $(this.pauseID).click(function() {
      event.preventDefault();
      self.song.Pause();
      self.isPlaying = false;
      self.TogglePlay();
    });

    let loopID = this.loopID;
    $(this.loopID).click(function() {
      event.preventDefault();
      if (self.isLooping) {
        self.isLooping = false;
        $(loopID).removeClass("looping").addClass("loop");
      }
      else {
        self.isLooping = true;
        $(loopID).removeClass("loop").addClass("looping");
      }
      self.song.Loop( self.isLooping );
      self.CheckActive();
    });
  }

  StartPlay() {
    this.isPlaying = true;
    buzz.all().stop();
    this.song.Play( this.isLooping );
    this.TogglePlay( false );
  }

  TogglePlay() {
    if (this.isPlaying) {
      $(this.playID).removeClass( "play" ).addClass( "playing" );
      $(this.pauseID).removeClass( "paused" ).addClass( "pause" );
    }
    else {
      $(this.playID).removeClass( "playing" ).addClass( "play" );
      $(this.pauseID).removeClass( "pause" ).addClass( "paused" );
    }
    this.CheckActive();
  }

  CheckActive() {
    this.owningPlaylist.CheckActive( this.songIndex );
  }

  SetActive() {
    $("#" + this.id).removeClass( "inactive" ).addClass( "active" );
  }

  SetInactive() {
    $("#" + this.id).removeClass( "active" ).addClass( "inactive" );
    $(this.playID).removeClass( "playing" ).addClass( "play" );
    $(this.pauseID).removeClass( "paused" ).addClass( "pause" );
    $(this.loopID).removeClass("looping").addClass("loop");
    this.isLooping = false;
    this.isPlaying = false;
    this.song.Stop();
  }
}
