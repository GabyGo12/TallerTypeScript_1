import { series } from "./data.js";
import { Serie } from "./serie.js";

const seriesTbody: HTMLElement | null = document.getElementById("series-tbody");
const averageSeasons: HTMLElement | null = document.getElementById("average-seasons");

function renderSeriesInTable(series: Serie[]): void {
    if (seriesTbody === null) {
        return;
    }

    series.forEach((serie: Serie) => {
        const row: HTMLTableRowElement = document.createElement("tr");
        row.innerHTML = `
            <td>${serie.id}</td>
            <td style="color: #8000ff; font-weight: bold;">${serie.name}</td>
            <td>${serie.channel}</td>
            <td>${serie.seasons}</td>
        `;
        seriesTbody.appendChild(row);
    });
}

function getAverageSeasons(series: Serie[]): number {
    let totalSeasons: number = 0;

    series.forEach((serie: Serie) => {
        totalSeasons += serie.seasons;
    });

    return totalSeasons / series.length;
}

function renderAverageSeasons(series: Serie[]): void {
    if (averageSeasons === null) {
        return;
    }

    const average: number = getAverageSeasons(series);
    averageSeasons.innerHTML = `<strong>Seasons average:</strong> ${average}`;
}

renderSeriesInTable(series);
renderAverageSeasons(series);