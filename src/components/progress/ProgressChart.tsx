import { Box } from '@chakra-ui/react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend)

type Props = {
  labels: string[]
  values: number[]
}

export default function ProgressChart({ labels, values }: Props) {
  return (
    <Box bg="white" p={4} borderRadius="lg" boxShadow="sm">
      {/* Learning time trend */}
      <Line
        data={{
          labels,
          datasets: [
            {
              label: 'Minutes',
              data: values,
              borderColor: '#3182ce',
              backgroundColor: 'rgba(49,130,206,0.2)',
              tension: 0.4
            }
          ]
        }}
        options={{
          responsive: true,
          plugins: { legend: { display: false } },
          scales: { y: { beginAtZero: true } }
        }}
      />
    </Box>
  )
}
