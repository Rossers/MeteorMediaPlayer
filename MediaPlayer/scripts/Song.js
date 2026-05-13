/** Song.js for Meteor Media Player.
 * @copyright: (C) 2017 Ross Metcalf in cooperation with Vancouver Film School. All Rights Reserved.
 * @author: Ross Metcalf {@link mailto:pg09ross@vfs.com}
 * @version: 1.0.0
 * @summary: Song object to attatch to ListItem inside Player.
 */
'use strict';

class Song {

  constructor(songName) {
    var path = "../MediaPlayer/media/music/" + songName;
    this.sound = new buzz.sound(path, { formats: ["mp3", "ogg"] });
    this.songName = songName;
  }

  Play( isLooping ) {
    this.sound.play();
    if (!isLooping) {
      this.sound.bindOnce("ended", function () {
        player.playNext();
      });
    }
  }

  Pause() {
    this.sound.pause();
  }

  Loop( isLooping ) {
    if (isLooping) {
      this.sound.loop();
      this.sound.unbind("ended");
    }
    else {
      this.sound.unloop();
      this.sound.bindOnce("ended", function () {
        player.playNext();
      });
    }
  }

  Stop() {
    this.sound.stop();
  }
}
