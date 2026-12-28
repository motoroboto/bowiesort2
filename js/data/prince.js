const princeDatasetVersion = "0.1";
const princeDataset = (dataSet["prince"] = {
  name: "Prince Songs",
  artist: "Prince",
  versions: { [princeDatasetVersion]: {} },
});

princeDataset.versions[princeDatasetVersion].options = [];
princeDataset.versions[princeDatasetVersion].songData = [];
