// Pad.js
// Attach to each pad SceneObject (that has InteractionComponent + AudioComponent).
// On tap: plays current instrument track for this pad.

// @input int padIndex = 0
// @input Component.ScriptComponent instrumentManagerScript
// @input Component.AudioComponent audio
// @input Component.InteractionComponent interaction

// Debug / self-test
// @input bool autoTest = false

// Optional visual feedback
// @input Component.RenderMeshVisual meshVisual
// @input bool flashWhite = false
// @input Asset.Material flashWhiteMaterial

var pressedScale = new vec3(1.0, 0.6, 1.0);
var releaseDelay = 0.08;

function flash() {
    if (!script.meshVisual) { return; }

    var so = script.meshVisual.getSceneObject();
    var t = so.getTransform();
    var baseScale = t.getLocalScale();

    // scale press
    t.setLocalScale(new vec3(baseScale.x * pressedScale.x, baseScale.y * pressedScale.y, baseScale.z * pressedScale.z));

    // optional white flash by swapping material briefly
    var baseMat = null;
    if (script.flashWhite && script.flashWhiteMaterial) {
        // RenderMeshVisual.mainMaterial is writable
        baseMat = script.meshVisual.mainMaterial;
        script.meshVisual.mainMaterial = script.flashWhiteMaterial;
    }

    var evt = script.createEvent("DelayedCallbackEvent");
    evt.bind(function() {
        if (isNull(so) || isNull(t)) { return; }
        t.setLocalScale(baseScale);
        if (baseMat) {
            script.meshVisual.mainMaterial = baseMat;
        }
    });
    evt.reset(releaseDelay);
}

function playPad() {
    if (!script.instrumentManagerScript || !script.instrumentManagerScript.api) {
        print("[Pad] Missing instrumentManagerScript api");
        return;
    }
    if (!script.audio) {
        print("[Pad] Missing AudioComponent");
        return;
    }

    var track = script.instrumentManagerScript.api.getTrack(script.padIndex);
    if (track && track.name) {
        print("[Pad] resolved track=" + track.name);
    } else {
        print("[Pad] resolved track=" + track);
    }
    if (!track) {
        print("[Pad] No AudioTrack assigned for pad " + script.padIndex + " instrument=" + script.instrumentManagerScript.api.getInstrument());
        return;
    }

    // Assign per-tap so switching instruments updates immediately
    script.audio.audioTrack = track;
    script.audio.play(1);
    flash();
}

function onTap(e) {
    print("[Pad] tapped padIndex=" + script.padIndex);
    playPad();
}

function init() {
    if (!script.interaction) {
        print("[Pad] No InteractionComponent input");
        return;
    }
    // Preferred: InteractionComponent events
    // Note: exact event name depends on LS version; try onTap first.
    if (script.interaction.onTap) {
        script.interaction.onTap.add(onTap);
    } else if (script.interaction.onTouchEnd) {
        script.interaction.onTouchEnd.add(onTap);
    } else {
        print("[Pad] InteractionComponent has no onTap/onTouchEnd event (check API)");
    }
}

init();

// Optional one-shot self-test (no UI tap needed)
if (script.autoTest) {
    var evt2 = script.createEvent("DelayedCallbackEvent");
    evt2.bind(function() {
        print("[Pad] autoTest firing padIndex=" + script.padIndex);
        playPad();
    });
    evt2.reset(0.25);
}

