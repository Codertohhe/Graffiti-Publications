// Single-subject home screen
const container = document.getElementById("subjectsContainer");

// Replace content with one subject and two big tabs
container.innerHTML = `
  <div class="single-card" role="article" aria-label="Curio LKG Aarambh Shabdmala">
    <h2 class="single-title">Curio LKG Aarambh Shabdmala</h2>
    <p class="single-desc">Welcome! Choose a tab below to watch guided lessons or ask the AI for help.</p>

    <div class="single-tabs">
      <button class="big-tab youtube-tab" onclick="window.open('https://www.youtube.com/results?search_query=Curio+LKG+Aarambh+Shabdmala', '_blank')" aria-label="Open YouTube">
        <lottie-player class="icon" src="./assets/Youtube.json" background="transparent" speed="1" loop autoplay aria-label="YouTube"></lottie-player>
        <span class="tab-label">Watch on YouTube</span>
      </button>

      <button class="big-tab ai-tab" onclick="window.open('https://ai.curiopublishing.in/', '_blank')" aria-label="Open AI helper">
        <lottie-player class="icon" src="./assets/eve.json" background="transparent" speed="1" loop autoplay aria-label="AI"></lottie-player>
        <span class="tab-label">Ask the AI</span>
      </button>
    </div>
  </div>
`;
