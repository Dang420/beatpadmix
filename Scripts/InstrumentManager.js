// InstrumentManager.js
// One AudioTrack per pad (8 pads) per instrument.
//
// API:
//   script.api.setInstrument(name)
//   script.api.getInstrument()
//   script.api.getTrack(padIndex)

// @input Asset.AudioTrackAsset[] keyboard
// @input Asset.AudioTrackAsset[] organ
// @input Asset.AudioTrackAsset[] guitar

// (optional legacy / future expansion)
// @input Asset.AudioTrackAsset[] drums

// Default instrument
var current = "keyboard";

function normalize(name) {
    if (!name) { return "keyboard"; }
    name = ("" + name).toLowerCase();
    if (name === "keys") { return "keyboard"; }
    return name;
}

function getArrayForInstrument(inst) {
    switch (inst) {
        case "keyboard": return script.keyboard;
        case "organ": return script.organ;
        case "guitar": return script.guitar;
        case "drums": return script.drums; // kept for compatibility; you can leave it unassigned
        default: return null;
    }
}

script.api.setInstrument = function(name) {
    name = normalize(name);

    // Per your request: only allow keyboard/organ/guitar (no drums)
    if (name !== "keyboard" && name !== "organ" && name !== "guitar") {
        print("[InstrumentManager] Unknown/disallowed instrument: " + name);
        return;
    }

    current = name;
    print("[InstrumentManager] Instrument = " + current);
};

script.api.getInstrument = function() {
    return current;
};

script.api.getTrack = function(padIndex) {
    var arr = getArrayForInstrument(current);
    if (!arr || arr.length === 0) {
        return null;
    }

    // Ensure an int index
    var i = Math.floor(padIndex);
    if (i < 0 || i >= arr.length) {
        print("[InstrumentManager] padIndex out of range: " + i + " for instrument=" + current + " (tracks=" + arr.length + ")");
        return null;
    }

    return arr[i];
};
