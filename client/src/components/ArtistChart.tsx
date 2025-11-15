import { useState, useEffect } from 'react'
import { Bar, BarChart, XAxis, YAxis } from 'recharts'

import type { ChartConfig } from '@/components/ui/chart'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'
import { useTopArtists } from '@/hooks/useTopArtists'

interface ArtistChartProps {
  timeRange: string
  limit?: number
}

export function ArtistChart({ timeRange, limit = 10 }: ArtistChartProps) {
  const { topArtists, isLoading, error } = useTopArtists(timeRange, limit)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkMobile()
    window.addEventListener('resize', checkMobile)

    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  if (isLoading) {
    return <div className="text-white">Loading chart data...</div>
  }

  if (error) {
    return <div className="text-red-500">Error loading chart data</div>
  }

  if (topArtists.length === 0) {
    return <div className="text-white">No artist data available</div>
  }

  // Transform artist data for the chart
  const chartData = topArtists.map(artist => ({
    name: artist.name,
    popularity: artist.popularity,
  }))

  // Create chart config with a single "popularity" key for the bar color
  const chartConfig: ChartConfig = {
    popularity: {
      label: 'Popularity',
      color: '#008726', // Single color for all bar
    },
  }

  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <BarChart
        accessibilityLayer
        data={chartData}
        layout="vertical"
        margin={{
          top: 5,
          left: 0,
          right: isMobile ? 5 : 0,
          bottom: 5,
        }}
      >
        <XAxis type="number" dataKey="popularity" hide />
        <YAxis
          dataKey="name"
          type="category"
          tickLine={false}
          tickMargin={isMobile ? 5 : 10}
          axisLine={false}
          interval={0}
          tick={{
            fill: '#e2e8f0',
            fontSize: isMobile ? 12 : 16,
          }}
          width={isMobile ? 130 : 210}
        />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <Bar
          dataKey="popularity"
          fill="var(--color-popularity)"
          radius={5}
          name="Popularity"
        />
      </BarChart>
    </ChartContainer>
  )
}
