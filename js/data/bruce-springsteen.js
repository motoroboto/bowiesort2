const bruceSpringsteenDatasetVersion = "2026-12-28";
const bruceSpringsteenDataset = (dataSet["bruce-springsteen"] = {
  name: "Bruce Springsteen Songs",
  artist: "Bruce Springsteen",
  versions: { [bruceSpringsteenDatasetVersion]: {} },
});

bruceSpringsteenDataset.versions[bruceSpringsteenDatasetVersion].options = [];
bruceSpringsteenDataset.versions[bruceSpringsteenDatasetVersion].songData = [];
