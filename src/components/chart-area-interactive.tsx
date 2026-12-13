"use client";

import { useState } from "react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export interface DailyOrderPoint {
  date: string;
  totalOrders: number;
  paidOrders: number;
}

interface ChartAreaInteractiveProps {
  data: DailyOrderPoint[];
}

const chartConfig = {
  totalOrders: {
    label: "Total Masuk",
    color: "#a1a1aa",
  },
  paidOrders: {
    label: "Pesanan Lunas",
    color: "#ffffff",
  },
} satisfies ChartConfig;

export function ChartAreaInteractive({ data }: ChartAreaInteractiveProps) {
  const [timeRange, setTimeRange] = useState("14d");

  const daysToShow = timeRange === "7d" ? 7 : timeRange === "14d" ? 14 : 30;
  const filteredData = data.slice(-daysToShow);

  const periodTotal = filteredData.reduce(
    (sum, item) => sum + item.totalOrders,
    0
  );
  const periodPaid = filteredData.reduce(
    (sum, item) => sum + item.paidOrders,
    0
  );

  return (
    <Card className="@container/card gap-3 border-[#262626] bg-[#111111] py-4 shadow-none">
      <CardHeader className="px-5">
        <CardTitle className="font-headline text-base font-semibold text-white">
          Volume Order Masuk vs Pelunasan ({daysToShow} Hari Terakhir)
        </CardTitle>
        <CardDescription className="text-xs text-[#A1A1AA] font-sans tabular-nums">
          {periodTotal} order masuk · {periodPaid} terverifikasi lunas
        </CardDescription>
        <CardAction>
          <ToggleGroup
            type="single"
            value={timeRange}
            onValueChange={(value) => {
              if (value) setTimeRange(value);
            }}
            variant="outline"
            className="hidden border-[#2E2E32] *:data-[slot=toggle-group-item]:px-3! *:data-[slot=toggle-group-item]:text-xs! *:data-[slot=toggle-group-item]:text-[#D4D4D8] *:data-[slot=toggle-group-item]:data-[state=on]:bg-white *:data-[slot=toggle-group-item]:data-[state=on]:text-[#050505] *:data-[slot=toggle-group-item]:data-[state=on]:font-semibold @[640px]/card:flex"
          >
            <ToggleGroupItem value="30d">30 Hari</ToggleGroupItem>
            <ToggleGroupItem value="14d">14 Hari</ToggleGroupItem>
            <ToggleGroupItem value="7d">7 Hari</ToggleGroupItem>
          </ToggleGroup>

          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger
              className="flex w-32 @[640px]/card:hidden border-[#666666] bg-[#18181B] text-white"
              size="sm"
              aria-label="Pilih rentang waktu"
            >
              <SelectValue placeholder="14 Hari" />
            </SelectTrigger>
            <SelectContent className="rounded-xl border-[#2E2E32] bg-[#111111] text-white">
              <SelectItem value="30d">30 Hari</SelectItem>
              <SelectItem value="14d">14 Hari</SelectItem>
              <SelectItem value="7d">7 Hari</SelectItem>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent className="px-3 pt-1 sm:px-5">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[168px] w-full"
        >
          <AreaChart data={filteredData}>
            <defs>
              <linearGradient id="fillTotalOrders" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#a1a1aa" stopOpacity={0.14} />
                <stop offset="95%" stopColor="#a1a1aa" stopOpacity={0.01} />
              </linearGradient>
              <linearGradient id="fillPaidOrders" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ffffff" stopOpacity={0.22} />
                <stop offset="95%" stopColor="#ffffff" stopOpacity={0.01} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="#242428" />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={28}
              stroke="#A1A1AA"
              tickFormatter={(value) => {
                const date = new Date(`${value}T00:00:00+07:00`);
                return date.toLocaleDateString("id-ID", {
                  month: "short",
                  day: "numeric",
                });
              }}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(value) =>
                    new Date(`${value}T00:00:00+07:00`).toLocaleDateString(
                      "id-ID",
                      {
                        weekday: "short",
                        day: "numeric",
                        month: "short",
                      }
                    )
                  }
                  indicator="dot"
                />
              }
            />
            <Area
              dataKey="totalOrders"
              type="monotone"
              fill="url(#fillTotalOrders)"
              stroke="#A1A1AA"
              strokeWidth={1.5}
              strokeDasharray="4 4"
            />
            <Area
              dataKey="paidOrders"
              type="monotone"
              fill="url(#fillPaidOrders)"
              stroke="#FFFFFF"
              strokeWidth={2}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
