const { parse } = require("csv-parse");
const fs = require("fs");

const results = [];

const isHabitablePlanets = (planet) => {
  return (
    planet["koi_disposition"] === "CONFIRMED" &&
    planet["koi_insol"] > 0 &&
    planet["koi_insol"] < 1.1 &&
    planet["koi_prad"] < 1.6
  );
};

fs.createReadStream("./kepler_data.csv")
  .pipe(
    parse({
      comment: "#",
      columns: true,
    }),
  )
  .on("data", (data) => {
    if (isHabitablePlanets(data)) results.push(data);
  })
  .on("error", (err) => {
    console.log(err);
  })
  .on("end", () => {
    console.log(results);
    console.log(results.length);
    console.log("done");
  });
// parse().on;
