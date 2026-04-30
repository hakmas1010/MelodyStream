import MelodyStreamPlayer, { Event } from "react-native-track-player"
module.exports = async function () {
  try {
    MelodyStreamPlayer.addEventListener(Event.RemotePlay, () => {
      MelodyStreamPlayer.play()
    })
    MelodyStreamPlayer.addEventListener(Event.RemotePause, () => {
      MelodyStreamPlayer.pause()
    })
    MelodyStreamPlayer.addEventListener(Event.RemoteNext, () => {
      MelodyStreamPlayer.skipToNext()
    })
    MelodyStreamPlayer.addEventListener(Event.RemotePrevious, () => {
      MelodyStreamPlayer.skipToPrevious()
    })
    MelodyStreamPlayer.addEventListener(Event.RemoteSeek, ({ position }) => {
      MelodyStreamPlayer.seekTo(position)
    })
    MelodyStreamPlayer.addEventListener(Event.RemoteStop, () => {
      MelodyStreamPlayer.stop()
    })
  } catch (error) {
    console.log("Player failed to setup")
  }
}
