// InstrumentButton.js
// Attach to each UI button object that has an InteractionComponent.
//
// @input string instrumentName = "drums" {"widget":"combobox","values":["drums","keyboard","organ","guitar"]}
// @input Component.ScriptComponent instrumentManagerScript
// @input Component.InteractionComponent interaction

function onTap() {
    if (!script.instrumentManagerScript || !script.instrumentManagerScript.api) {
        print("[InstrumentButton] Missing instrumentManagerScript api");
        return;
    }
    script.instrumentManagerScript.api.setInstrument(script.instrumentName);
}

function init() {
    if (!script.interaction) {
        print("[InstrumentButton] Missing InteractionComponent input");
        return;
    }

    if (script.interaction.onTap) {
        script.interaction.onTap.add(onTap);
    } else if (script.interaction.onTouchEnd) {
        script.interaction.onTouchEnd.add(onTap);
    } else {
        print("[InstrumentButton] InteractionComponent has no onTap/onTouchEnd event (check API)");
    }
}

init();
