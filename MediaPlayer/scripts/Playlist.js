/** Playlist.js for Meteor Media Player.
 * @copyright: (C) 2017 Ross Metcalf in cooperation with Vancouver Film School. All Rights Reserved.
 * @author: Ross Metcalf {@link mailto:pg09ross@vfs.com}
 * @version: 1.0.0
 * @summary: Playlist to manage songs inside Player.
 */
'use strict';

class Playlist {

  constructor( playlistID, playlistTitle ) {
    this.id = playlistID;
    this.playlistTitle = playlistTitle;
    this.songList = [];
    this.activeSongIndex = 0;
    this.SetTitle();
  }

  SetTitle() {
    let markup = this.playlistTitle;
    $("#opened-pl-title").append(markup);
  }

  PlayNext( isRandom ) {
    let nextSongIndex = this.activeSongIndex + 1;
    if (isRandom) {
      nextSongIndex = Math.floor(Math.random() * (this.songList.length));
      if (nextSongIndex == this.activeSongIndex && this.songList.length > 1) {
        nextSongIndex++;
      }
    }
    if (nextSongIndex >= this.songList.length) {
      nextSongIndex = 0;
    }
    this.songList[nextSongIndex].StartPlay();
  }

  AddSong( songName ) {
    let newItem = new ListItem( songName, this, this.songList.length );
    this.songList.push(newItem);
    return this.id;
  }

  Refresh( parentID ) {
    for (var i = 0; i < this.songList.length; i++) {
      this.songList[i].Appear( parentID )
    }
  }

  CheckActive( songIndex ) {
    if ( this.activeSongIndex != songIndex ) {
      this.songList[this.activeSongIndex].SetInactive();
      this.activeSongIndex = songIndex;
      this.songList[this.activeSongIndex].SetActive();
    }
    else {
      this.songList[this.activeSongIndex].SetActive();
    }
  }
}
