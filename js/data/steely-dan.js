const steelyDanDatasetVersion = "0.1";
const steelyDanDataset = (dataSet["steely-dan"] = {
  name: "Steely Dan Songs",
  artist: "Steely Dan",
  versions: { [steelyDanDatasetVersion]: {} },
});

steelyDanDataset.versions[steelyDanDatasetVersion].options = [];
steelyDanDataset.versions[steelyDanDatasetVersion].songData = [];
