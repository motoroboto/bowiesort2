function fitArtistName() {
  const title = document.getElementById("artist-name");
  title.style.fontSize = "";
  if (!window.matchMedia("(max-width: 600px)").matches) {
    return;
  }

  const style = window.getComputedStyle(title);
  const baseFontSize = parseFloat(style.fontSize);
  const availableWidth =
    title.clientWidth -
    parseFloat(style.paddingLeft) -
    parseFloat(style.paddingRight);
  const canvas = fitArtistName.canvas || document.createElement("canvas");
  fitArtistName.canvas = canvas;
  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Unable to measure artist title text");
  }

  context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  const textWidth = context.measureText(title.textContent).width;
  if (availableWidth > 0 && textWidth > availableWidth) {
    title.style.fontSize = `${(baseFontSize * availableWidth) / textWidth}px`;
  }
}

window.addEventListener("resize", fitArtistName);

function updateArtistName() {
  const dataset = dataSet[currentDatasetId];
  if (!dataset) {
    throw new Error(`Unknown dataset: ${currentDatasetId}`);
  }

  const outputElement = document.getElementById("artist-name");
  outputElement.textContent = dataset.artist;
  fitArtistName();
  document.querySelectorAll("[data-dataset-asset]").forEach((element) => {
    const fallbackSrc = element.dataset.datasetAssetFallback;
    element.onerror = fallbackSrc
      ? () => {
          element.onerror = null;
          element.src = fallbackSrc;
        }
      : null;
    element.src = `${getDatasetAssetRoot(dataset)}${element.dataset.datasetAsset}`;
  });
  document.title = `${dataset.artist} Song Sorter`;
  document.querySelector(".resultHeader h1").textContent =
    `Your ${dataset.artist} Song Ranking`;

  const hasSortableSongs = songData.length >= 2;
  const startButton = document.getElementById("start-button");
  const loadButton = document.getElementById("load-button");
  startButton.disabled = !hasSortableSongs;
  loadButton.disabled = !hasSortableSongs;

  if (!hasSortableSongs) {
    startButton.textContent = "Coming Soon";
    document.querySelector("#info > p").textContent =
      `Song data for ${dataset.artist} is coming soon.`;
  }
}
