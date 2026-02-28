const fs = require("fs");
const path = require("path");

let cachedCatalog = null;

function loadCatalog() {
  if (cachedCatalog) {
    return cachedCatalog;
  }

  const catalogPath = path.resolve(__dirname, "../../../assets/data/package-catalog.json");
  const fileContents = fs.readFileSync(catalogPath, "utf8");
  cachedCatalog = JSON.parse(fileContents);
  return cachedCatalog;
}

function getPackageCatalog() {
  return loadCatalog();
}

function getPackageById(packageId) {
  return loadCatalog().find((item) => item.id === packageId) || null;
}

module.exports = {
  getPackageById,
  getPackageCatalog
};
