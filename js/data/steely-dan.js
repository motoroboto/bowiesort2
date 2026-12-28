const steelyDanDatasetVersion = "2026-12-28";
const steelyDanDataset = (dataSet["steely-dan"] = {
  name: "Steely Dan Songs",
  artist: "Steely Dan",
  versions: { [steelyDanDatasetVersion]: {} },
});

steelyDanDataset.versions[steelyDanDatasetVersion].options = [];
steelyDanDataset.versions[steelyDanDatasetVersion].songData = [];
