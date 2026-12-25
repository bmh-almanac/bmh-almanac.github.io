/* Almanac shell service worker.
 *
 * TWO rules, both learned the hard way.
 *
 * 1. NEVER cache API responses. Those are money, board state and doctrine on the
 *    tailnet backend, and a stale number served from a cache is precisely the
 *    failure this project exists to prevent.
 *
 * 2. ALWAYS bypass the HTTP cache for the shell itself. GitHub Pages sets its own
 *    cache headers, and that cache sits UNDERNEATH this worker — so a plain
 *    fetch() here happily returns yesterday's HTML and network-first quietly
 *    becomes cache-first. That is why "I pushed an update and the phone did not
 *    change" is the classic PWA failure. `cache: "reload"` forces the real
 *    network every time; the SW cache is then only ever a genuine offline
 *    fallback.
 */
const VERSION = 'almanac-shell-v258';   // v258: DEEP FIELD, the way off: after CLASSIC DESK in PROOF's card the classic desk could come back as an early, unfinished layout, its worlds and card overlapping; now, when the classic desk's card is taller than it was when DEEP FIELD came on, the way off lays the classic desk out again (the test is not made while a constellation is open); otherwise the way off does what it did before (card #599; still today's desk for everyone unless a device opened desk.html#deep=on) // v257: DEEP FIELD behind its switch, the switch on the glass: on a device that chose the classic desk a small word DEEP FIELD at the top left opens TURN IT ON; when DEEP FIELD stops the word is red, says why and offers TRY AGAIN and KEEP CLASSIC; a device that remembers DEEP FIELD shows only the ground until its first frame instead of the classic desk first (card #584; still today's desk for everyone unless a device opened desk.html#deep=on) // v256: FILL & SIGN — a PDF picked from your Drive saves its signed copy back into the folder it came from, whatever its name (the page sends the file's fingerprint and the Mac finds it); a file that is not in Drive still goes to your phone and says why (his report 12-17) // v255: DEEP FIELD behind its switch, the return: a world whose figure changed since he last looked carries a tall bone bar before its name, one row under the temperature line says how many changed and since when and opens a small list of now and then (the money world says only that it moved), and each changed world answers with two beats of light; opening a world takes its bar away, and with nothing changed nothing is added (card #584; still today's desk for everyone unless a device opened desk.html#deep=on) // v254: DEEP FIELD behind its switch, the weight: on the field a close's ring now pushes each world it crosses, and the world swings out, back past its seat and home while its name stands still; a train of closes sends up to three rings; under reduced motion or cuts nothing swings (card #584; still today's desk for everyone unless a device opened desk.html#deep=on) // v253: DEEP FIELD behind its switch, the card becomes the light: close a QA card in THE WORK's room by night and the card's edge lights, a bead of warm light leaves the button and flies up to the horizon, the horizon glints where it landed and the room's sun answers one notch; under reduced motion or cuts only the sun answers; by day nothing plays (card #584; still today's desk for everyone unless a device opened desk.html#deep=on) // v252: DEEP FIELD behind its switch, a close feeds the sun: close a card by hand and its mark falls from its world to the sun as a bead of light, the sun flashes, up to three rings cross the worlds and the sky swells under them, and one more star is born in the sky; under reduced motion or cuts the star is simply there (card #584; still today's desk for everyone unless a device opened desk.html#deep=on) // v251: THE EAR — EXPORT NOW beside the 4 PM and 10 PM schedule: one tap writes today's ear file to Drive on the spot, the same file and folder the scheduled exports write, so an episode can be talked through right after listening (his ask 12-12) // v250: DEEP FIELD behind its switch, the spin and the lens: drag the field sideways and the eight worlds turn about the spine, a flick coasts on to a whole turn and every world settles home to the pixel; by night, hold a press on a world and starlight bends round it before the dive begins; reduced motion and cuts keep the field still (card #583; still today's desk for everyone unless a device opened desk.html#deep=on) // v249: DEEP FIELD behind its switch, the flight: from one room, tap another world on the rail and the camera pulls out of the world you are in, crosses the system past the sun and falls into the next one in under a second; the old header lifts off, the new room's name and number rise as the camera arrives, and a second tap in the air skips straight to the room; a room reached cold, a resize, reduced motion and the lamp keep the plain cut (card #582; still today's desk for everyone unless a device opened desk.html#deep=on) // v248: DEEP FIELD behind its switch, the rail and RADIO's eclipse: inside a room the eight worlds stand as a rail of crescents lit from that room's sun, the current world a hollow ring; tap RADIO and it glides onto the sun for a total eclipse, a ring of light and a corona round its limb while its doors orbit; the CH 19 door falls through the eclipse into RADIO's room, its own words lifting off the door to become the room's header, which counts live; from any room RADIO on the rail flies home into the eclipse; at Fold width the sun keeps its drawn seat (card #582; still today's desk for everyone unless a device opened desk.html#deep=on) // v247: DEEP FIELD behind its switch, the dive and the oval: tap a world and the camera falls into it, the world becomes the room's horizon under a header that folds to one line at the first scroll, and HOME is the same move backwards; on the Fold's inner screen and wider the eight worlds ride one oval round the spine with a faint orbit line; a room starts just under its sunrise so its first rows read (card #581 and card #582; still today's desk for everyone unless a device opened desk.html#deep=on) // v246: DEEP FIELD behind its switch, small fixes: on the Fold, PROOF opens with its card and its controls in the first screen; CLASSIC DESK is quieter; the sun's focus ring hugs the sun; the stamp wraps whole beside the PAPER button; SOUL's total prints once (card #581; still today's desk for everyone unless a device opened desk.html#deep=on) // v245: DEEP FIELD, the new desk, behind a switch: today's desk for everyone until you open desk.html#deep=on on a device (remembered there; #deep=off goes back, and so does CLASSIC DESK inside PROOF). A real sky drawn by the GPU: the sun, eight lit worlds, one star per build, every mark counted, and the sun opens PROOF, what each mark counts beside what was served (card #581, first cut; the dive, the spin and the feed come next) // v244: THE GLOVEBOX leaves the desk for BIK Zip Docs, his ruling 12-05 ('needs to go in zip docs...not on the desk'): the 🧰 GLOVEBOX pill and glovebox.html are gone; truck paper is Zip Docs' TRUCK PAPER side (card #577) // v243: THE GLOVEBOX — a truck repair bill or a receipt from the camera roll or the camera, its four corners set (edge finder, loupe while dragging, Color / Scan / B&W), filed as one PDF in Operations/Vehicle/Maintenance as 'date Kind - your words'; never over the top of a file, a retry never files twice; 🧰 GLOVEBOX on the field beside FILL & SIGN and BOOK A LOAD (card #577, his ask 12-05) // v242: THE SIDE CHANNEL — a talk holds when you leave the app: the answer keeps speaking behind your maps, what you had already said is sent, and the mic reopens by itself when you come back inside ten minutes; a web page gets no mic behind another app, so it cannot listen there (card #567, his ask 12-01) // v241: every HOLD (close, rule, record, log, posted) starts on a left press even while macOS reads another mouse button as held down, the way it did all morning on 11-28 (card #553) // v240: NOT TAKEN THIS MONTH leaves the middle of the bill card and becomes a line in the card's menu — one stray tap or a failed drag can no longer write it (card #555) // v239: a bill card answers a tap or a right-click — PAID, record it in MONTHLY — so paying a bill by hand no longer needs a drag that may not land (card #552) // v238: FILL & SIGN's date stamp opens on today's date at every hour — it read the UTC day, so from 7 PM Eastern (8 PM in summer) it offered tomorrow's (card #548) // v237: THE BOOKS names every uncategorized row, all time, with the door to file each; the uncategorized lane stands apart, income kept out (card #308) // v236: the import box says what the bank never posted — 'n expired', red when a load still carried one, naming it, and the money summary names what is still pending inside the road (card #314) // v235: THE CIRCLE — tap BUILD MY NETWORK on the Q4 band: your people (CJ, Mike), who they are in your words, how long since you reached each, + TOUCH logs what happened in one box, SOMEONE NEW adds a person; the line counts people reached this quarter with the sparks beside (card #467, his ask 10-31) // v234: THE HOLD is THE GRADE — the month's bills as a mountain road: each step wears that day's bills (hover or tap a day for the list), a snow line where the money in sight (cash + owed) runs out; MONTH · QUARTER · YEAR, a tap on a month opens it (card #463, his ask 10-31) // v233: a skipped bill is no longer a stone in THE HOLD, and THE BUDGET says 'not taken this month' beside it (card #462 follow-through) // v232: THE NUT — 'not taken this month' on an open bill skips that one cycle by your word (the IRS took no Tax Repayment in October): off the open list and the counts, shown dim with UNDO, back next month (card #462, his ruling 10-31) // v231: THE PILE — 'maintenance — fleet cost' on a row's menu files it as Truck Maintenance in one tap: off the pile, into the nut's reserve, never a load (card #461, his ask 10-31) // v230: THE SKY WATCH — 📡 SKY on the masthead opens the NWS national radar (still, ▶ LOOP) with every major storm and every warning on your lane; the desk screams a red banner while a hurricane, nor'easter, blizzard, ice storm or emergency stands or a warning sits over home or a stop; the sky reads after the field paints, the last good read keeps screaming with its age, heads-up watches listed quietly, readable on paper, an old read says its age in a dim AS OF line and every open of the sky reads it again (card #459, his ask 10-28) · a short-fused warning over your road (tornado, severe storm, snow squall) is said on the phone line, the 📡 SKY door and the sheet — listed, not rung, never 'no warning'; places that could not be checked say LANE PARTLY UNKNOWN; a warning past its end leaves the desk; a lane storm held over an unread road says when it was last seen // v229: RADIO tapped from inside a room leaves the room and opens its doors on the field — no longer crushed into the top rail over MONEY and SOUL (card #456, his report 10-24) // v228: a cash withdrawal never waits on the floor's pile — posted, pending or an expired ATM hold, it files straight into the fold (card #455, his word 10-24) // v227: an expired bank hold no longer reads as a second charge — on the floor it folds shut under the load's live rows (bank never charged · n · $), on THE BOOKS record it hides behind one tap; the money never counted it (card #454, his report 10-24) // v226: FILL & SIGN gains 📧 Email — the signed copy to the address the receiver reads out at the drop (dictation-friendly, read back big before SEND), the last 5 broker emails one tap each; sent from your Gmail (card #453, his ask 10-21) // v225: BOOK A LOAD no longer promises the maps text — Twilio is stopped (it never delivered), his ruling 10-21 // v224: MAKE BOL sends the load card's own Load Log line, so a short direct-customer number (Stark-Summit 3, Mom 3, Pine Tree 3) makes the right customer's BOL instead of failing as ambiguous (card #451, his report 10-21) // v223: BOOK A LOAD — a filing that did not land, or was sent but not found again, shows its error and keeps your card; only a filed load gets a receipt (card #448 review) // v222: BOOK A LOAD beside FILL & SIGN on the field — a load you booked yourself, by photo or your words, gets the whole file a rate con gets: Load Log row, folder, invoice, BMH available, the maps text; every blank named, nothing filed until FILE IT (card #448, his ask 10-21) // v221: THE EAR — flags whose words scrolled off the live trail no longer stack at the bottom where your new flag lands; the newest words land at the bottom edge as they always did (card #447, his report 10-18) // v220: THE EAR — the back pages list each day's listens (name one, tap one to read its words and flags), a mute or another app no longer splits a listen, and a dead zone holds takes and flags on the phone and sends them at their own moment when signal returns (cards #445 #446, his ask 10-18) // v219: the GPS fix keeps its own age — a cached position up to five minutes old is no longer sent as 'just now', on the desk and to Goose (card #357) // v218: THE TOPICS — PICK A TOPIC beside PREP NEXT on the pad: every brainstorm topic by arc, the whole question to read, one tap opens the one you pick prepped and speaking; said and skipped shown done (card #444, your ask 10-17) // v217: THE SHELF gains a science lane (its own color) — Feynman and Smil move in from 'no lane yet' (card #438, his ruling 10-17) // v216: THE PILE — four from his Audible library, and a finished book he wants again waits there marked AGAIN · 2ND PASS while it stands on the shelf (card #438, his ask 10-17) // v215: THE SHELF holds his Audible library — 36 books with his own covers and a fiction lane of its own (card #438); its desk change rode c388f7d under v214's number, so this bump makes every phone take it // v214: THE Q4 BAND — your quarter under the canon and the daily minimum: Q4's road with the pickup at today and the days left, OPTIMIZE TRUCKING · TELL MY STORY · BUILD MY NETWORK big and bold with one live figure each (loads to go · posts this week · sparks), each a door to its orb; the pickup drives the first time you see it; the mirror is a '👀 n TO LOOK AT' chip inside it (card #437, your ask 10-17) // v213: reading is its own category — IN MY EARS (listening) and IN MY HANDS (reading) each get a panel, the pile starts a book by LISTEN or READ, the shelf says how the finished went in, the orb reads GOING IN · 🎧 · 📖 (card #438, his ruling 10-16) // v212: THE SHELF is a library — every section folds on a tap of its header, each lane is its own bookcase (rows on boards) and folds alone, all remembered on this device; the 12 books the system has used are on it (card #438, his ask 10-16) // v211: LEARN opens on THE SHELF — covers face-out for the books in your ears, the finished standing spine-out by lane, the pile and who sent it; the wire one tap away (card #438, his ask 10-16) // v210: HOTSHOT — LOADS TO GO replaces the dead 10/1 clock: how many more loads cover the month, its basis in words, the slots (card #428, his ask 10-16) // v209: GLASS — NOT POSTING on any queued post or a whole item; it folds under DROPPED and RESTORE brings it back (card #431, his ask 10-16) // v208: GLASS — the queue remembers the chapters you folded, on this device, so you know where you left off posting (his ask 10-16) // v207: THE FIELD — the ON THE HOOK lines and THE LOAD pill are gone; FILL & SIGN sits alone, centered under the daily routine, then the load book (his ruling 10-16) // v206: PLANNING — tap an item's tasks open: a box per task, a field to add, ✕ to remove, 'n of N' on the row; reached from the item's menu (its tasks) or its chip (card #429, his ask 10-16) // v205: MONEY — a load whose Total Rate cell is blank reads 'rate unknown' / '——', never $0 or 'null', on the chase clock, the lane and THE BOOKS (load 21347402 landed blank, entry 90) // v204: THE DESK — a dead line is not a missing key: when the spine can't be reached and a key is saved, it says so, keeps trying on its own and never asks for the token; a 401 still asks, saying the key was refused (his report 10-14) // v203: THE EAR — ⚑ FLAG marks what hit you (one tap, UNDO), TALK pauses the ear and keeps your why, the trail shows the mark binding to the words as they land (card #426, his ask 10-14) // v202: MONEY — a load's net moves with every expense dropped on it; nothing dropped shows the load total; a fee comes out only where a deposit measured it (his ruling 10-13, entry 87) // v201: PLANNING — the quick inbox and the shopping list fold on a tap of their header, remembered on this device (his ask 10-10) // v200: GLASS — EDIT every queued post: your words saved over the draft, tested and copied as yours, BACK TO THE DRAFT any time (card #419, his ask 10-10) // v199: GLASS — THE DRIP: HOLD · POSTED under every post, POSTED AS ONE THREAD for a whole item, n/N OUT on the row (card #417, his ask 10-10) // v198: the MONTHLY ask shows its scrollbar — a bill below the fold no longer reads as missing (his report 10-09) // v197: GLASS — HOLD · POSTED on every ready queue item records it in one act, and anything OUT folds under SENT (card #410, his word 10-09) // v196: THE PREP — PREP NEXT on the pad opens the next brainstorm topic as a run with its dossier, and a prepped pad speaks (▶ and THE BREAK); the plain pad stays silent (card #405, his ruling 10-06) // v195: the field grows to hold the canon card plus the orbs' sky — no orb crowded or under the card on a phone or a laptop; a wide desktop unchanged (card #401) // v194: THE FIELD brings every orb home — the top arc no longer lands above the screen, and the field returns scrolled to the top (card #400) // v193: FILL & SIGN sits beside THE LOAD pill on the field — a broker agreement is one tap from the field, no orb (his ask 10-04) // v192: the chief-of-staff seat is GOOSE (was ATLAS) — the mode button, its lines, the thread and the lock screen; 'talk to me, Goose' opens a fresh run (his ruling 10-03) // v191: bik-dispatch moved to its own origin, bik-dispatch.github.io — /dispatch/ is now a redirect plus a kill switch for the old worker (card #388) // v190: FILL & SIGN zooms — − % + and pinch; pages sharpen near the glass; stamps hold their spot on the paper at any zoom (card #387) //   // v189: Dispatch lives beside us: caches and windows kept apart (card #376) // v188: the #cfg fix itself (desk.html + companion.html) — v187 went out carrying only its version line when a sibling session's commit picked it up (card #384) // v187: a #cfg link is honored only with both the address and the key, and only for an https spine or this Mac's loopback — a key-less link can no longer send the stored bearer to a stranger (card #384) // v186: FILL & SIGN from the load card opens that load's own rate con and saves it back to the folder it came from; a file with no load number goes to the phone (card #382) // v185: FILL & SIGN stamps — Signature, Initials, Address, MC, DOT, Phone, Email set once under ⚙ Stamps, one tap each; text previews at the size it prints and rests on the line tapped (card #381) // v184: the app is named bik-almanac (manifest + page titles; BIK = Blacktop Intelligence Krew) and Detent is gone — the desk's THE INSTRUMENT switch and detent.html removed; a notification tap opens the desk's radio room (card #377) // v183: GLASS tracks the beacon — every queue item dated and this week's held in the backlog, NEXT per lane with the rest one row each, WHO ANSWERED THE BEACON, Substack declared, the story's frontier (card #366) // v182: THE GLASS ready for the 10/1 launch — the queue of drafts with COPY, RECORD A POST and ADD LINK on the lane, the pin that never covers the strip, the door says who it's for (card #364) // v181: THE SERVICE CLUSTER — countdown gauges, the date window, HOLD TO LOG and the reset (card #362) // v180: THE SERVICE CLOCK on the HOTSHOT orb — oil life, tire rotation, trailer axle lube (card #362) // v179: THE GLASS joins the field — the community orb, its room FIRST LIGHT: the build odometer from the book, the dash of wins, the window test, the lane (card #360)   // v178: the destination fills as he types from the shell's own city list (card #355); a fix older than five minutes is never sent and the plan is never blanked over the device's date (cards #334 #337); the budget wall says why a line has no evidence (card #348)   // v177: THE DAY says when a window could not be read (card #333), a trend bucket before the load book is hatched (card #341), a blank to-go names the figure that could not be read (card #346)

// The version gauge that cannot lie (Almanac #8): the page asks, the worker
// answers — the chip renders what is actually installed, never a hardcoded
// string that drifts. SKIP_WAITING lets the chip's tap activate an update.
self.addEventListener('message', e => {
  if (e.data?.type === 'VERSION')
    e.source?.postMessage({type: 'VERSION', version: VERSION});
  if (e.data?.type === 'SKIP_WAITING') self.skipWaiting();
});
const SHELL = ['./', './index.html', './manifest.json',
               './desk.html',
               './companion.html', './ear.html', './history.html',
               './vendor/leaflet.js', './vendor/leaflet.css',
               './icons/icon-192.png', './icons/icon-512.png',
               './icons/badge-96.png'];

self.addEventListener('install', e => {
  // ALL OR NOTHING (card #99): a single missed file fails the whole install,
  // so the old worker and its COMPLETE cache stay live and the browser
  // retries later. The old per-file .catch(()=>{}) let a flaky connection
  // install a holey cache — which activate then trusted, deleting the last
  // good one. A permanent 404 here means a broken deploy and SHOULD refuse
  // to ship; the runtime fetch handler still tops the cache up per-request.
  e.waitUntil(
    caches.open(VERSION)
      .then(c => Promise.all(SHELL.map(u =>
        fetch(u, {cache: 'reload'}).then(r => {
          if (!r.ok) throw new Error('shell fetch failed: ' + u + ' ' + r.status);
          return c.put(u, r);
        }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  // Deleting the old caches is safe ONLY because install is now atomic —
  // activate cannot run behind a partial cache (card #99).
  // Only OUR caches (card #376): CacheStorage is shared by every worker on this
  // origin. Dispatch moved to its own origin (card #388); its old
  // 'almanac-dispatch-*' caches here are cleared by /dispatch/'s kill switch.
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k.startsWith('almanac-shell-') && k !== VERSION)
                                .map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Web Push (Almanac #10). The payload is written by spine/push.py; the url
// says which surface answers the tap. Budgeted at the SENDER — by the time a
// push reaches this handler it has already earned its place, so it is shown.
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) {}
  // requireInteraction + a heavy vibration: a push that costs a day's budget
  // must not scroll away with the sea — it stays until Bryan dismisses it.
  // THE ROAD GATE (card #218). An approval push carries its own verdict door:
  // the decision URL and a SINGLE-USE token that exists nowhere on the Mac in
  // plaintext — only as a sha256 there and as these bytes here. That is what
  // stops an agent on the box approving its own tool call, so the token must
  // stay inside this worker: it rides notification.data, never a URL, never a
  // page, never localStorage.
  const isApproval = d.kind === 'approval' && d.approval_id && d.token;
  // Each approval gets its OWN tag. The ambient 'almanac' tag is deliberately
  // singular — a new push replaces the last — and that is exactly wrong here:
  // a second question arriving would silently eat the first, and the hook
  // behind it would sit waiting on a notification he never saw.
  e.waitUntil(self.registration.showNotification(d.title || 'Almanac', {
    body: d.body || '',
    data: isApproval
      ? { url: d.url, kind: 'approval', approval_id: d.approval_id, token: d.token }
      : { url: d.url || './desk.html#radio' },
    icon: './icons/icon-192.png',
    badge: './icons/badge-96.png',
    tag: isApproval ? `approval-${d.approval_id}` : 'almanac',
    renotify: true,
    requireInteraction: true,
    vibrate: [180, 60, 180, 60, 320],
    actions: isApproval
      ? [{ action: 'approve', title: 'Approve' }, { action: 'deny', title: 'Deny' }]
      : undefined,
  }));
});

self.addEventListener('notificationclick', e => {
  const data = e.notification.data || {};
  // A verdict from the lock screen. It answers from INSIDE the worker so the
  // token never reaches a page — and so a tap works with the phone locked and
  // the app closed, which is the only state that matters when he is driving.
  if (data.kind === 'approval' && (e.action === 'approve' || e.action === 'deny')) {
    e.notification.close();
    e.waitUntil(
      fetch(data.url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ decision: e.action, token: data.token }),
      }).then(r => r.json().catch(() => ({})).then(d => ({ ok: r.ok, status: r.status, d }))).then(({ ok, status, d }) => {
        // Silence would read as "sent" while the call sat waiting on the Mac.
        // A failed verdict says so, on its own notification, in words.
        // 409 "already <status>" is his second tap, not a failure — the first landed.
        if (!ok && !(status === 409 && /^already/.test(d.error || ''))) return self.registration.showNotification('Verdict did not land', {
          body: `Your ${e.action} came back ${status}. The call is still waiting — `
              + `open the desk, or it expires on its own.`,
          icon: './icons/icon-192.png', badge: './icons/badge-96.png',
          tag: `approval-${data.approval_id}-failed`, requireInteraction: true,
        });
        // An ATLAS document edit applies INSIDE this request (card #224). A verdict that
        // landed but wrote nothing must say so here — the run row alone is not enough
        // when the phone is the surface he is holding.
        if (ok && d.applied && d.applied.ok === false) return self.registration.showNotification('Approved — but nothing was written', {
          body: d.applied.words || 'the change did not land; check the file by hand',
          icon: './icons/icon-192.png', badge: './icons/badge-96.png',
          tag: `approval-${data.approval_id}-noapply`, requireInteraction: true,
        });
      }).catch(() => self.registration.showNotification('Verdict did not send', {
        // Off the tailnet — the common case in a dead zone. Say which, plainly.
        body: 'No route to the spine. Check Tailscale; the call is still waiting.',
        icon: './icons/icon-192.png', badge: './icons/badge-96.png',
        tag: `approval-${data.approval_id}-failed`, requireInteraction: true,
      }))
    );
    return;
  }
  // A BODY tap on an approval (not a button) must not navigate to the POST-only
  // decision URL — that is a dead page. Send him to the desk instead.
  e.notification.close();
  // Detent was deleted 10-02 (card #377): a notification still in the tray from
  // before that names its page, so it lands on the desk's radio room instead of a 404.
  const asked = (data.kind === 'approval' ? './desk.html#hand' : data.url) || './desk.html#radio';
  const target = new URL(asked.replace('detent.html', 'desk.html'),
                         self.registration.scope).href;
  // An old Dispatch window (before card #388 moved it to its own origin) may
  // still sit under /dispatch/ on a phone; it belongs to another worker, so
  // navigate() would reject and focus() would raise the wrong app. Skip it.
  const dispatchScope = self.registration.scope + 'dispatch/';
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list)
      if (c.url.startsWith(self.registration.scope) && !c.url.startsWith(dispatchScope) && 'focus' in c) {
        c.navigate(target);
        return c.focus();
      }
    return clients.openWindow(target);
  }));
});

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  // Card #209: an /api/ path is data wherever it is served from — the same
  // origin included (a same-origin GET of a run's messages used to be copied
  // into CacheStorage below, so a THERAPIST transcript could land in the
  // phone's cache). Rule 1 above, made mechanical: never touch /api/.
  if (u.pathname.startsWith('/api/')) return;
  // /dispatch/ is a redirect and a kill switch since card #388 (bik-dispatch
  // lives at bik-dispatch.github.io). Its own sw.js must reach a phone that
  // opened the old address, so this worker never caches or answers for it.
  if (u.pathname.startsWith('/dispatch/') || u.pathname === '/dispatch') return;
  if (u.origin !== location.origin) return;        // a foreign origin is never cached

  const isShell = e.request.mode === 'navigate' ||
                  u.pathname.endsWith('/') ||
                  u.pathname.endsWith('.html');

  e.respondWith(
    fetch(isShell ? new Request(e.request.url, {cache: 'reload'}) : e.request)
      .then(r => {
        if (r && r.ok && e.request.method === 'GET') {
          const copy = r.clone();
          caches.open(VERSION).then(c => c.put(e.request, copy));
        }
        return r;
      })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./')))
  );
});
