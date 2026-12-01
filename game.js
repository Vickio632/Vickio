* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  user-select: none;
  -webkit-user-select: none;
  touch-action: none;
}

body {
  overflow: hidden;
  background: #090a0f;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #fff;
}

canvas { display: block; }

#overlay {
  position: fixed;
  inset: 0;
  background: rgba(9, 10, 15, 0.95);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  z-index: 50;
  padding: 12px;
  overflow-y: auto;
}

.header-row {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 10px;
}

h1 {
  font-size: 28px;
  letter-spacing: 2px;
  color: #00ffcc;
}

.coin-pill {
  background: #1e2436;
  border: 1px solid #facc15;
  color: #facc15;
  padding: 6px 14px;
  border-radius: 20px;
  font-weight: 800;
  font-size: 14px;
}

/* Multiplayer Panel */
.mp-panel {
  background: #131929;
  border: 1px solid #2b3854;
  border-radius: 8px;
  padding: 10px;
  width: 100%;
  max-width: 680px;
  margin-bottom: 10px;
}

.mp-tabs {
  display: flex;
  gap: 8px;
  justify-content: center;
}

.mode-btn {
  flex: 1;
  padding: 8px;
  background: #0b0e17;
  color: #94a3b8;
  border: 1px solid #2b3854;
  border-radius: 6px;
  font-weight: 700;
  font-size: 12px;
}

.mode-btn.active {
  background: #00ffcc;
  color: #090a0f;
  border-color: #00ffcc;
}

#p2p-controls {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.room-row {
  display: flex;
  gap: 8px;
  justify-content: center;
  align-items: center;
}

.room-row button {
  padding: 8px 14px;
  background: #38bdf8;
  color: #090a0f;
  border: none;
  border-radius: 5px;
  font-weight: 800;
  font-size: 12px;
}

#my-room-code {
  font-weight: 800;
  color: #00ffcc;
  font-size: 15px;
  letter-spacing: 2px;
}

#join-code-input {
  padding: 8px;
  border-radius: 5px;
  border: 1px solid #334155;
  background: #0b0e17;
  color: #fff;
  text-transform: uppercase;
  font-weight: 700;
  width: 190px;
  touch-action: auto;
  user-select: text;
  -webkit-user-select: text;
}

#net-status {
  font-size: 12px;
  color: #facc15;
}

/* Loadout Selectors */
.selectors {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(145px, 1fr));
  gap: 8px;
  width: 100%;
  max-width: 680px;
  margin-bottom: 12px;
}

.sel-box {
  background: #141a29;
  border: 1px solid rgba(0, 255, 204, 0.3);
  border-radius: 6px;
  padding: 6px 8px;
  text-align: left;
}

.sel-box label {
  display: block;
  font-size: 10px;
  color: #00ffcc;
  font-weight: 700;
  margin-bottom: 3px;
}

.sel-box select {
  width: 100%;
  background: #0b0e17;
  color: #fff;
  border: 1px solid #2b364f;
  padding: 5px;
  border-radius: 4px;
  font-size: 12px;
  touch-action: auto;
}

#unlock-btn {
  padding: 10px 28px;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 800;
  color: #090a0f;
  background: #facc15;
  border: none;
  border-radius: 6px;
}

#play-btn {
  padding: 12px 44px;
  font-size: 18px;
  font-weight: 800;
  letter-spacing: 2px;
  color: #090a0f;
  background: #00ffcc;
  border: none;
  border-radius: 8px;
  box-shadow: 0 0 20px rgba(0, 255, 204, 0.5);
}

/* HUD */
#hud {
  position: fixed;
  inset: 0;
  pointer-events: none;
  display: none;
  z-index: 10;
}

#crosshair {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 16px;
  height: 16px;
}

#crosshair::before, #crosshair::after {
  content: '';
  position: absolute;
  background: #00ffcc;
}

#crosshair::before { top: 7px; left: 0; width: 16px; height: 2px; }
#crosshair::after { top: 0; left: 7px; width: 2px; height: 16px; }

#hitmarker {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) rotate(45deg);
  width: 22px;
  height: 22px;
  opacity: 0;
  transition: opacity 0.08s;
}

#hitmarker::before, #hitmarker::after {
  content: '';
  position: absolute;
  background: #ff2a6d;
}

#hitmarker::before { top: 10px; left: 0; width: 22px; height: 2px; }
#hitmarker::after { top: 0; left: 10px; width: 2px; height: 22px; }

#top-bar {
  position: absolute;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(15, 20, 35, 0.85);
  padding: 6px 14px;
  border-radius: 6px;
  border: 1px solid rgba(0, 255, 204, 0.3);
  font-size: 12px;
  font-weight: 700;
}

#top-bar span { color: #00ffcc; }

#menu-btn {
  pointer-events: auto;
  background: #ff2a6d;
  color: #fff;
  border: none;
  padding: 4px 10px;
  border-radius: 4px;
  font-weight: 700;
  font-size: 11px;
}

#top-left {
  position: absolute;
  top: 10px;
  left: 12px;
  background: rgba(15, 20, 35, 0.85);
  padding: 6px 12px;
  border-left: 3px solid #00ffcc;
  border-radius: 4px;
  font-size: 13px;
}

#dash-bar-wrap { width: 90px; height: 5px; background: #1e2738; margin-top: 4px; }
#dash-bar { width: 100%; height: 100%; background: #ff2a6d; }

#top-right {
  position: absolute;
  top: 10px;
  right: 12px;
  text-align: right;
  background: rgba(15, 20, 35, 0.85);
  padding: 6px 12px;
  border-right: 3px solid #ff2a6d;
  border-radius: 4px;
}

#weapon-name { font-size: 12px; font-weight: 700; color: #ff2a6d; }
#ammo-val { font-size: 18px; font-weight: 800; }

#joystick-zone {
  position: absolute;
  bottom: 20px;
  left: 20px;
  width: 130px;
  height: 130px;
  pointer-events: auto;
}

#joystick-base {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  border: 2px solid rgba(0, 255, 204, 0.35);
  position: relative;
}

#joystick-stick {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: rgba(0, 255, 204, 0.6);
  position: absolute;
  top: 38px;
  left: 38px;
}

#look-zone {
  position: absolute;
  top: 50px;
  right: 0;
  width: 55%;
  height: calc(100% - 110px);
  pointer-events: auto;
}

#action-buttons {
  position: absolute;
  bottom: 65px;
  right: 16px;
  pointer-events: auto;
  display: grid;
  grid-template-columns: repeat(3, 58px);
  gap: 8px;
}

#action-buttons button {
  height: 54px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: rgba(15, 20, 35, 0.8);
  color: #fff;
  font-weight: 800;
  font-size: 11px;
}

#btn-shoot {
  background: rgba(255, 42, 109, 0.85) !important;
  grid-column: span 2;
  font-size: 15px !important;
}

#slot-bar {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 6px;
  pointer-events: auto;
}

.slot-btn {
  padding: 8px 10px;
  font-size: 10px;
  font-weight: 700;
  background: rgba(15, 20, 35, 0.85);
  color: #a0b0c8;
  border: 1px solid #2d3852;
  border-radius: 5px;
}

.slot-btn.active { border-color: #00ffcc; color: #00ffcc; }

#scope-overlay {
  position: fixed;
  inset: 0;
  pointer-events: none;
  display: none;
  z-index: 5;
  background: radial-gradient(circle, transparent 28%, rgba(5, 8, 15, 0.96) 30%);
}

#flash-overlay, #damage-overlay {
  position: fixed;
  inset: 0;
  opacity: 0;
  pointer-events: none;
  z-index: 20;
  transition: opacity 0.3s;
}
#flash-overlay { background: #fff; }
#damage-overlay { background: rgba(255, 0, 50, 0.45); }
