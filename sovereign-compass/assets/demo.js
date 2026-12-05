"use strict";
const modal = document.getElementById("demo-dialog");
const video = document.getElementById("demo-video");
const launch = document.getElementById("watch-demo");
const status = document.getElementById("demo-status");
const save = document.getElementById("save-demo");
const filename = "SOVEREIGN_COMPASS_DEMONSTRATION.mp4";
let downloadUrl;
launch.addEventListener("click", () => {
  status.textContent = "";
  modal.showModal();
  video.play().catch(() => { if (modal.open) status.textContent = "Press Play to start the demonstration."; });
});
document.getElementById("close-demo").addEventListener("click", () => modal.close());
modal.addEventListener("close", () => { video.pause(); launch.focus(); });
video.addEventListener("error", () => { status.textContent = "Video unavailable in this browser. Use Save video to open it separately."; });
function videoBlob() {
  const raw = atob(demoPayload);
  const bytes = Uint8Array.from(raw, c => c.charCodeAt(0));
  return new Blob([bytes], {type: "video/mp4"});
}
function browserDownload() {
  if (!downloadUrl) downloadUrl = URL.createObjectURL(videoBlob());
  const link = document.createElement("a");
  link.href = downloadUrl;
  link.download = filename;
  modal.appendChild(link);
  link.click();
  link.remove();
  status.textContent = "Download requested. Check your browser’s downloads or save dialog.";
}
save.addEventListener("click", async () => {
  save.disabled = true;
  try {
    if (!save.dataset.downloadOnly && typeof window.showSaveFilePicker === "function") {
      let handle;
      try {
        handle = await window.showSaveFilePicker({suggestedName: filename, types: [{description: "MP4 video", accept: {"video/mp4": [".mp4"]}}]});
      } catch (error) {
        if (error.name === "AbortError") { status.textContent = "Save cancelled."; return; }
        status.textContent = "File picker unavailable. Press Save video again to download.";
        save.dataset.downloadOnly = "true";
        return;
      }
      const writer = await handle.createWritable();
      try { await writer.write(videoBlob()); await writer.close(); }
      catch (error) { try { await writer.abort(); } catch (_) {} throw error; }
      status.textContent = "Video saved.";
    } else { browserDownload(); }
  } catch (error) { status.textContent = "Could not save video. The original is available in assets/demonstration.mp4."; }
  finally { save.disabled = false; }
});
window.addEventListener("pagehide", () => { if (downloadUrl) { URL.revokeObjectURL(downloadUrl); downloadUrl = undefined; } });
