import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';




ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top',
    },
    title: {
      display: true,
      text: 'Chart.js Bar Chart',
    },
  },
};

const labels = ['January', 'February', 'March', 'April', 'May', 'June', 'July'];

export const data = {
  labels,
  datasets: [
    {
      label: 'Dataset 1',
      data: [250,150,300,200,50,200,200],
      backgroundColor: 'rgba(0, 0, 255, 1)',
    },
    {
      label: 'Dataset 2',
      data:  [190,150,300,200,50 ,45 ,280],
      backgroundColor: 'rgba(255, 225, 0 , 1)',
    },
  ],
};

const Graph12 = () => {

    return (
        <div>
             <Bar options={options} data={data} />
        </div>
    )
}

export default Graph12