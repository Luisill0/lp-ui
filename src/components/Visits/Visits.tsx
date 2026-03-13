import { useContext, useEffect, useState } from "react";
import { GlobalContext } from "../../context/global";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Filler,
    Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Filler,
    Legend
);

export const options = {
    responsive: true,
    plugins: {
        legend: {
            display: false
        }
    },
    scales: {
        y: {
            display: false,
        },
        x: {
            display: false,
        }
    }
};

const labels = ['January', 'February', 'March', 'April', 'May', 'June', 'July'];

export const data = {
    labels,
    datasets: [
        {
            fill: true,
            tension: 0.6,
            data: labels.map(() => Math.floor(Math.random() * 1000) + 20),
            borderColor: '#BB86FC',
            backgroundColor: '#7B4BF0',
            pointRadius: 0,
        },
    ],
};


const PageVisits = () => {
    const { getVisits } = useContext(GlobalContext);
    const [visitsCount, setVisitsCount] = useState(0);
    const [value, setValue] = useState("total");

    useEffect(() => {
        const fetchVisits = async () => {
            const count = await getVisits(value === "unique");
            setVisitsCount(count);
        }
        fetchVisits();
    }, []);

    const handleChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value;
        setValue(value);
        const count = await getVisits(value === "unique");
        setVisitsCount(count);
    }

    return (
        <div
            className="
                w-75 p-5 mt-5       
                flex flex-col
                border border-mist rounded-2xl
                bg-midnight/50 backdrop-blur-sm
            "
        >
            <div className="flex items-center justify-between">
                <p className="text-3xl text-lavender/75">Visits</p>
                <div className="relative w-30 flex items-center">
                    <select
                        className="
                            w-full bg-midnight text-ghost border border-mist/40 rounded-xl px-3 py-2 appearance-none focus:border-vivid-violet focus:ring-2 focus:ring-vivid-violet/30 transition
                            cursor-pointer hover:border-lavender/60
                        "
                        value={value}
                        onChange={handleChange}
                    >
                        <option value="total" className="bg-midnight text-ghost">Total</option>
                        <option value="unique" className="bg-midnight text-ghost">Unique</option>
                    </select>
                    <svg
                        className="pointer-events-none absolute top-1/2 -translate-y-1/2 right-3 h-4 w-4 text-lavender"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <path d="M6 8l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
            </div>

            <div className="flex justify-between items-center pl-4">
                <div className="pt-4 text-4xl">{visitsCount}</div>
                <div className="pointer-events-none pt-4">
                    <Line options={options} data={data} width={100} />
                </div>
            </div>
        </div>
    )
}

export default PageVisits;