(function (w) {
  'use strict';
  let interrupted=null,current=null,serial=0,timer=null;
  const normalize=s=>String(s).normalize('NFC').replace(/\s+/g,' ').trim();
  function stop(){const cb=interrupted;interrupted=null;serial++;cb?.();if(timer)clearTimeout(timer);timer=null;if(current){current.onerror=null;current.onended=null;current.onplaying=null;current.pause();current.removeAttribute('src');current.load();current=null;}try{w.AndroidTTS?.stop?.();}catch{}try{w.speechSynthesis?.cancel();}catch{}}
  function native(text,rate,status){
    if(w.AndroidTTS?.speak){w.AndroidTTS.setSpeechRate?.(rate);w.AndroidTTS.speak(text);status?.("Android text-to-speech.");return;}
    if(!w.speechSynthesis){status?.("Audio unavailable on this device.");return;}
    const u=new w.SpeechSynthesisUtterance(text);u.lang='en-US';u.rate=rate;
    u.onend=()=>status?.("Playback complete.");u.onerror=()=>status?.("Device playback failed.");w.speechSynthesis.speak(u);if(w.speechSynthesis.paused)w.speechSynthesis.resume();
  }
  const oldAudioKeys={"Discuss something (never \"discuss about\")":"Discuss something (nunca \"discuss about\")","Comes in (for products)":"Comes in (para productos)","That's funny (ironic)":"That's funny (irónico)","We will endeavor to reply within two days. [Formal. In conversation, use “try to.”]":"We will endeavor to reply within two days. [Formal. En conversación, try to.]","The airline clawed back the refund after finding a duplicate payment. Claw back a bid.":"The airline clawed back the refund after finding a duplicate payment. For the site-specific phrase claw back a bid, retain the original wording and confirm what bid refers to from a real example before teaching a definition.","Keep your chin up. You'll get another chance. The coach told us to pull our socks up before the next match. [“Pull your socks up” is especially common in Britain.]":"Keep your chin up. You'll get another chance. The coach told us to pull our socks up before the next match. [Pull your socks up es especialmente británico.]","Would you have told him? [Listen for “would you,” “have” and “him” separately, then replay the full sentence.]":"Would you have told him? [Escuchar por separado would you, have y him. Volver a oír la frase completa.]","I didn't say she stole the money. [Repeat three times. Stress “I,” then “say,” then “money.”]":"I didn't say she stole the money. [Repetir tres veces con énfasis en I, say y money, respectivamente.]"};
  function getSavedEntry(text){
    const k=normalize(text),old=oldAudioKeys[k]||k.replace('Today’s vocabulary','Vocabulario del día');
    const entry=w.STOIC_AUDIO_INDEX?.entries?.[k]||w.STOIC_AUDIO_INDEX?.entries?.[old];
    return entry&&/^audio\/[a-f0-9]{64}\.mp3$/.test(entry.file)?entry:null;
  }
  function hasSavedAudio(text){return !!getSavedEntry(text);}
  function speakSavedOnly(text,rate=0.9,status,onInterrupt){
    stop();const token=serial;if(!text||!String(text).trim())return false;
    const entry=getSavedEntry(text);
    if(!entry){status?.("No saved recording for this text.");return false;}interrupted=onInterrupt;
    try{
      const audio=new w.Audio(entry.file);current=audio;audio.playbackRate=rate;audio.preservesPitch=true;
      audio.onplaying=()=>{if(token===serial)status?.((entry.voiceLabel||"Saved audio")+" · existing recording.");};
      audio.onended=()=>{if(token===serial){current=null;interrupted=null;status?.("Playback complete.");}};
      audio.onerror=()=>{if(token===serial){current=null;interrupted=null;status?.("The saved recording is unavailable.");}};
      const playing=audio.play();if(playing?.catch)playing.catch(()=>{if(token===serial)status?.("Couldn’t play the saved recording.");});
      return true;
    }catch{status?.("Couldn’t play the saved recording.");return false;}
  }
  function speak(text,rate=0.9,status,lookup,onInterrupt){
    stop();const token=serial;if(!text||!String(text).trim())return;
    interrupted=onInterrupt;
    const entry=(lookup&&getSavedEntry(lookup))||getSavedEntry(text);let usedFallback=false;
    function fallback(){if(token!==serial||usedFallback)return;usedFallback=true;if(timer)clearTimeout(timer);timer=null;if(current){current.onerror=null;current.onplaying=null;current.pause();current=null;}try{native(text,rate,status);}catch{status?.("Unable to play audio.");}}
    if(!entry||!/^audio\/[a-f0-9]{64}\.mp3$/.test(entry.file)){fallback();return;}
    try{const audio=new w.Audio(entry.file);current=audio;audio.playbackRate=rate;audio.preservesPitch=true;
      audio.onplaying=()=>{if(token!==serial)return;if(timer)clearTimeout(timer);timer=null;status?.((entry.voiceLabel||"Saved audio")+" · saved audio.");};
      audio.onended=()=>{if(token===serial){current=null;interrupted=null;status?.("Playback complete.");}};
      audio.onerror=fallback;timer=setTimeout(fallback,10000);const playing=audio.play();if(playing?.catch)playing.catch(fallback);
    }catch{fallback();}
  }
  function setRate(rate){if(current)current.playbackRate=Math.max(0.6,Math.min(1.4,rate));}
  async function downloadOffline(status){
    if(w.AndroidTTS){status("All available recordings are already included in the app.");return;}
    try{
      if(!navigator.serviceWorker)throw Error();
      const reg=await navigator.serviceWorker.ready;const target=reg.active;if(!target)throw Error();
      const channel=new MessageChannel();channel.port1.onmessage=e=>{const m=e.data;if(m.type==='progress')status("Saving audio: "+m.done+" of "+m.total);else if(m.type==='done'){status("Audio saved for offline use.");channel.port1.close();}else if(m.type==='error'){status("Download incomplete. Check your connection and available storage.");channel.port1.close();}};
      status("Preparing download…");target.postMessage({type:'CACHE_AUDIO'},[channel.port2]);
    }catch{status("Couldn’t prepare the offline download.");}
  }
  w.StoicAudio={speak,speakSavedOnly,hasSavedAudio,stop,setRate,downloadOffline};
  w.addEventListener('pagehide',stop);
  if(typeof document!=='undefined')document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
})(window);
