const kateBushDatasetVersion = "2026-12-28";
const kateBushDataset = (dataSet["kate-bush"] = {
  name: "Kate Bush Songs",
  artist: "Kate Bush",
  versions: { [kateBushDatasetVersion]: {} },
});

kateBushDataset.versions[kateBushDatasetVersion].options = [];
kateBushDataset.versions[kateBushDatasetVersion].songData = [];
