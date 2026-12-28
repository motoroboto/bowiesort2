const talkingHeadsDatasetVersion = "0.1";
const talkingHeadsDataset = (dataSet["talking-heads"] = {
  name: "The Talking Heads Songs",
  artist: "The Talking Heads",
  versions: { [talkingHeadsDatasetVersion]: {} },
});

talkingHeadsDataset.versions[talkingHeadsDatasetVersion].options = [];
talkingHeadsDataset.versions[talkingHeadsDatasetVersion].songData = [];
