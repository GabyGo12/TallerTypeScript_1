import { series } from "./data.js";
import { Serie } from "./serie.js";
var seriesTbody = document.getElementById("series-tbody");
var averageSeasons = document.getElementById("average-seasons");
function renderSeriesInTable(series) {
    if (seriesTbody === null) {
        return;
    }
    series.forEach(function (serie) {
        var row = document.createElement("tr");
        row.innerHTML = "\n            <td>".concat(serie.id, "</td>\n            <td style=\"color: #8000ff; font-weight: bold;\">").concat(serie.name, "</td>\n            <td>").concat(serie.channel, "</td>\n            <td>").concat(serie.seasons, "</td>\n        ");
        seriesTbody.appendChild(row);
    });
}
function getAverageSeasons(series) {
    var totalSeasons = 0;
    series.forEach(function (serie) {
        totalSeasons += serie.seasons;
    });
    return totalSeasons / series.length;
}
function renderAverageSeasons(series) {
    if (averageSeasons === null) {
        return;
    }
    var average = getAverageSeasons(series);
    averageSeasons.innerHTML = "<strong>Seasons average:</strong> ".concat(average);
}
renderSeriesInTable(series);
renderAverageSeasons(series);
//# sourceMappingURL=main.js.map