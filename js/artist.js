function updateArtistName() {
  const dataset = dataSet[currentDatasetId];
  if (!dataset) {
    throw new Error(`Unknown dataset: ${currentDatasetId}`);
  }

  const outputElement = document.getElementById("artist-name");
  outputElement.textContent = dataset.artist;
  document.querySelectorAll("[data-dataset-asset]").forEach((element) => {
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
