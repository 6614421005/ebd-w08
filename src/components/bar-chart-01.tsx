"use client";
import React, { useEffect, useState } from "react";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ChartData,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

interface SongData {
    Song: string;
    Streaming: number;
    Youtube: number;
    Tiktok: number;
}

export const options = {
    responsive: true,
    plugins: {
        legend: {
            position: "top" as const,
            labels: {
                color: "#ffffff", // ตัวอักษร legend
            },
        },
        title: {
            display: true,
            text: "Top 10 Songs : Streaming Comparison",
            color: "#ffffff",
        },
    },
    scales: {
        x: {
            ticks: {
                color: "#ffffff",
            },
            grid: {
                color: "rgba(255, 255, 255, 0.1)", // เส้นกริดแนวตั้ง
            },
        },
        y: {
            ticks: {
                color: "#ffffff",
            },
            grid: {
                color: "rgba(255, 255, 255, 0.15)", // เส้นกริดแนวนอน
            },
            border: {
                color: "#ffffff", // กรอบแกน Y
            },
        },
    },
};


async function getData(): Promise<SongData[]> {
    const res = await fetch("http://localhost:3000/api/graph01/");
    if (!res.ok) {
        throw new Error("Failed to get data");
    }
    return res.json();
}

export function BarChart01() {
    const [data, setData] = useState<ChartData<"bar", number[], string>>({
        labels: [],
        datasets: [],
    });

    useEffect(() => {
        async function fetchData() {
            const jsonData: SongData[] = await getData();
            console.log("API DATA:", jsonData);

            setData({
                labels: jsonData.map(item => item.Song),
                datasets: [
                    {
                        label: "Spotify Streams",
                        data: jsonData.map(item => item.Streaming),
                        backgroundColor: "rgba(29, 185, 84, 0.6)",
                        borderColor: "rgb(29, 185, 84)",
                        borderWidth: 2,
                    },
                    {
                        label: "YouTube Views",
                        data: jsonData.map(item => item.Youtube),
                        backgroundColor: "rgba(255, 0, 0, 0.6)",
                        borderColor: "rgb(255, 0, 0)",
                        borderWidth: 2,
                    },
                    {
                        label: "TikTok Views",
                        data: jsonData.map(item => item.Tiktok),
                        backgroundColor: "rgba(0, 0, 0, 0.6)",
                        borderColor: "#ffffff", // ขอบขาว จะเด่นมาก
                        borderWidth: 2,
                    },

                ],
            });
        }

        fetchData();
    }, []);

    return <Bar data={data} options={options} />;
}
