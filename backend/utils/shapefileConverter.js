import fs from "fs";
import unzipper from "unzipper";
import shp from "shpjs";

export async function zipShpToGeoJSON(zipPath) {
  // unzip to temp folder
  const tempDir = zipPath + "_unzipped";
  if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir);
  await fs.createReadStream(zipPath).pipe(unzipper.Extract({ path: tempDir })).promise();

  // find the .shp/.dbf/.prj
  const files = fs.readdirSync(tempDir);
  let shpFile;
  for (const f of files) if (f.endsWith(".shp")) shpFile = `${tempDir}/${f}`;
  if (!shpFile) throw new Error("No .shp found in zip");

  // read zip as buffer and use shpjs to parse
  const buffer = fs.readFileSync(zipPath);
  const geojson = await shp(buffer);
  return geojson;
}
