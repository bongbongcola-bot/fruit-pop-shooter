export class AudioFX {
  constructor(){this.muted=false;this.ctx=null;}
  unlock(){if(this.muted)return;this.ctx??=new (window.AudioContext||window.webkitAudioContext)();if(this.ctx.state==='suspended')this.ctx.resume();}
  toggle(){this.muted=!this.muted;return this.muted;}
  tone(freq,duration=.08,type='sine',slide=0){if(this.muted)return;this.unlock();const t=this.ctx.currentTime,o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;o.frequency.setValueAtTime(freq,t);o.frequency.linearRampToValueAtTime(freq+slide,t+duration);g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+duration);o.connect(g).connect(this.ctx.destination);o.start(t);o.stop(t+duration);}
  play(name){const sounds={shoot:[440,.1,'sine',160],bounce:[740,.04,'square',-80],pop:[220,.16,'triangle',520],drop:[170,.25,'sawtooth',-100],gameover:[310,.7,'triangle',-230]};this.tone(...(sounds[name]||sounds.shoot));}
}
