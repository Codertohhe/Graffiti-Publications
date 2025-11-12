const container = document.getElementById("subjectsContainer");

container.innerHTML = `
  <div class="single-card" role="article" aria-label="Knowledge Connect - 1">
    <h2 class="single-title">Knowledge Connect - 1</h2>
    <p class="single-desc">
      Welcome! Choose a tab below to watch guided lessons or take help from PDFs.
    </p>

    <div class="single-tabs">
      <a class="big-tab youtube-tab" id="youtubeLink" href="./chapters.html" target="_blank" rel="noopener noreferrer" aria-label="Open YouTube Chapters">
        <lottie-player class="icon" src="./assets/Youtube.json" background="transparent" speed="1" loop autoplay aria-hidden="true"></lottie-player>
        <span class="tab-label">Watch on YouTube</span>
      </a>

      <a class="big-tab ai-tab" id="aiLink" href="./pdfs.html" target="_blank" rel="noopener noreferrer" aria-label="Open PDF list">
        <lottie-player class="icon" src="./assets/pdf.json" background="transparent" speed="1" loop autoplay aria-hidden="true"></lottie-player>
        <span class="tab-label">PDF</span>
      </a>
    </div>
  </div>
`;

// Add robust click fallback: try window.open and if blocked, navigate in the same tab
function addRobustLink(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener("click", function (e) {
    e.preventDefault();
    const url = this.href;
    // Try to open in a new tab
    const newWin = window.open(url, "_blank");
    // If popup was blocked, open in the same tab
    if (!newWin) {
      window.location.href = url;
    }
  });
}

addRobustLink("youtubeLink");
addRobustLink("aiLink");
// Links are semantic <a> elements with target="_blank" — no JS required for navigation.
