/**
 * Google Consent Mode v2 + Widerruf ohne Neuladen.
 *
 * Läuft als kleines Skript ganz oben im <head>, VOR Google Analytics:
 * 1. Setzt den Standard: analytics_storage, ad_storage, ad_user_data und ad_personalization = «denied».
 * 2. Google Analytics selbst bleibt wie bisher blockiert (type="text/plain"), bis Usercentrics den
 *    Dienst «Google Analytics» freigibt («Basic»-Variante: ohne Einwilligung lädt nichts von Google).
 * 3. Hört auf die Usercentrics-Ereignisse (UC_CONSENT u. a.) und liest danach den Stand des Dienstes:
 *    - erlaubt: Consent-Update «granted» für analytics_storage, Messung an
 *    - widerrufen: sofort Update «denied» für alle vier Arten, Google Analytics über den offiziellen
 *      Schalter window['ga-disable-…'] stilllegen, GA-Cookies löschen, keine Ereignisse mehr
 * 4. Kommt jemand von Cal.com mit ?termin=gebucht zurück, wird das gemerkt und die Adresse sofort
 *    bereinigt – so landen keine Buchungsdaten (Cal.com hängt z. B. Name und E-Mail an) in Analytics.
 *
 * lib/track.ts sendet nur, wenn window.oaMessung === true. Nichts wird vor der Einwilligung
 * zwischengespeichert oder später nachgesendet. Anleitung fürs Usercentrics-Konto: VEROEFFENTLICHUNG.md
 */
export const GA_ID = "G-Q7NLFK76LC";
export const GA_DIENST = "Google Analytics";

export const CONSENT_SCRIPT = `(function(){
var w=window,GA=${JSON.stringify(GA_ID)},DIENST=${JSON.stringify(GA_DIENST)};
w.dataLayer=w.dataLayer||[];
if(typeof w.gtag!=='function'){w.gtag=function(){w.dataLayer.push(arguments);};}
w.gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});
w.oaMessung=false;w.oaConsentBekannt=false;w['ga-disable-'+GA]=true;
try{var q=new URLSearchParams(location.search);if(q.get('termin')==='gebucht'){sessionStorage.setItem('oa-termin','gebucht');history.replaceState(history.state,'',location.pathname+location.hash);}}catch(e){}
function cookiesWeg(){try{var h=location.hostname.split('.'),dom=[''];for(var i=0;i<h.length-1;i++){dom.push('; domain=.'+h.slice(i).join('.'));}
document.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();if(/^(_ga|_gid|_gat)/.test(n)){dom.forEach(function(d){document.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+d;});}});}catch(e){}}
function setze(ok){ok=!!ok;var vorher=w.oaMessung,erst=!w.oaConsentBekannt;w.oaMessung=ok;w['ga-disable-'+GA]=!ok;w.oaConsentBekannt=true;
if(ok&&!vorher){w.gtag('consent','update',{analytics_storage:'granted'});}
if(!ok&&(vorher||erst)){w.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});}
if(!ok){cookiesWeg();}
try{w.dispatchEvent(new CustomEvent('oa-consent',{detail:{erlaubt:ok,erstmals:erst}}));}catch(e){}}
w.oaSetzeMessung=setze;
function pruefe(){var u2=w.UC_UI,u3=w.__ucCmp;try{
if(u2&&typeof u2.getServicesBaseInfo==='function'){var l=u2.getServicesBaseInfo();if(l&&l.length){setze(l.some(function(s){return s&&s.name===DIENST&&s.consent&&s.consent.status;}));return true;}}
if(u3&&typeof u3.getConsentDetails==='function'){u3.getConsentDetails().then(function(d){var s=d&&d.services;if(!s)return;setze(Object.keys(s).some(function(k){var x=s[k];return x&&x.name===DIENST&&x.consent&&x.consent.given;}));}).catch(function(){});return true;}
}catch(e){}return false;}
['UC_CONSENT','UC_UI_CMP_EVENT','UC_UI_INITIALIZED','ucEvent'].forEach(function(n){w.addEventListener(n,function(){pruefe();});});
var z=0,t=setInterval(function(){z++;if(w.oaConsentBekannt||z>120){clearInterval(t);return;}pruefe();},500);
})();`;
