for (const media of document.querySelectorAll(".step-media")) {
  const button = media.querySelector(".demo-button");
  const demo = media.querySelector(".demo");
  const video = demo.querySelector("video");
  const status = demo.querySelector(".demo-status");
  const unavailable = "This demo could not play. The written first-aid step is still available above.";

  video.addEventListener("error", () => { status.textContent = unavailable; });

  button.addEventListener("click", async () => {
    demo.hidden = false;
    button.setAttribute("aria-expanded", "true");
    status.textContent = "";
    if (!video.hasAttribute("src")) {
      const captions = document.createElement("track");
      captions.kind = "captions";
      captions.srclang = "en";
      captions.label = "English";
      captions.src = video.dataset.captions;
      captions.default = true;
      captions.addEventListener("error", () => {
        status.textContent = "Captions could not load. The written instructions are available above.";
      });
      video.src = video.dataset.src;
      video.append(captions);
    } else if (video.ended) {
      video.currentTime = 0;
    }

    try {
      await video.play();
    } catch (error) {
      status.textContent = error.name === "NotAllowedError"
        ? "Press play in the video controls to start."
        : unavailable;
    }
  });
}
