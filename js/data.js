/**
 * @typedef {{name: string, key: string, tooltip?: string, checked?: boolean, sub?: {name: string, tooltip?: string, checked?: boolean}[]}[]} Options
 * @typedef {Object.<string, boolean|string[]>} SongOptions
 * @typedef {{name: string, img: string, opts: SongOptions}} Song
 * @typedef {Song[]} SongData
 * @typedef {{name: string, img?: string, opts?: SongOptions}} TrackOverride
 * @typedef {string|TrackOverride} ReleaseTrack
 * @typedef {{album: string, img: string, opts?: SongOptions, tracks: ReleaseTrack[]}} AlbumGroup
 * @typedef {{expanded: string|string[], img?: string, opts?: SongOptions, tracks: ReleaseTrack[]}} ExpandedReleaseGroup
 * @typedef {Song|AlbumGroup|ExpandedReleaseGroup} SongEntry
 */

/**
 * Datasets are keyed by stable ID; each stores its own dated versions.
 *
 * @typedef {{options: Options, songData: SongEntry[]}} DatasetVersion
 * @typedef {{name: string, artist: string, assetFolder?: string, versions: Object.<string, DatasetVersion>}} Dataset
 * @type {Object.<string, Dataset>}
 */
const dataSet = {};

/**
 * Image root, will be appended to the start of every image URL.
 */
function getDatasetAssetRoot(dataset) {
  return `assets/${encodeURIComponent(dataset.assetFolder || dataset.artist)}/`;
}

let imageRoot = "assets/";
