import { formatRupiah } from "@/lib/utils";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export interface OrderDashboardStats {
  paidRevenue: number;
  unpaidCount: number;
  paidCount: number;
  closedCount: number;
}

interface SectionCardsProps {
  stats: OrderDashboardStats;
}

export function SectionCards({ stats }: SectionCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-3.5 px-4 lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      <Card className="@container/card border-[#262626] bg-[#111111] py-5 shadow-none">
        <CardHeader className="gap-1.5 px-5">
          <CardDescription className="text-xs font-medium text-[#A1A1AA]">
            Pendapatan Lunas
          </CardDescription>
          <CardTitle className="font-mono text-2xl font-semibold tabular-nums text-white @[250px]/card:text-3xl">
            {formatRupiah(stats.paidRevenue)}
          </CardTitle>
        </CardHeader>
      </Card>

      <Card
        className={`@container/card bg-[#111111] py-5 shadow-none ${
          stats.unpaidCount > 0 ? "border-[#524322]" : "border-[#262626]"
        }`}
      >
        <CardHeader className="gap-1.5 px-5">
          <CardDescription className="inline-flex items-center gap-2 text-xs font-medium text-[#E4E4E7]">
            {stats.unpaidCount > 0 && (
              <span
                className="size-2 rounded-full bg-amber-400 shrink-0"
                aria-hidden="true"
              />
            )}
            <span>Menunggu Bayar</span>
          </CardDescription>
          <CardTitle className="font-mono text-2xl font-semibold tabular-nums text-white @[250px]/card:text-3xl">
            {stats.unpaidCount}
          </CardTitle>
        </CardHeader>
      </Card>

      <Card className="@container/card border-[#262626] bg-[#111111] py-5 shadow-none">
        <CardHeader className="gap-1.5 px-5">
          <CardDescription className="text-xs font-medium text-[#A1A1AA]">
            Pesanan Lunas
          </CardDescription>
          <CardTitle className="font-mono text-2xl font-semibold tabular-nums text-white @[250px]/card:text-3xl">
            {stats.paidCount}
          </CardTitle>
        </CardHeader>
      </Card>

      <Card className="@container/card border-[#262626] bg-[#0D0D0F] py-5 shadow-none">
        <CardHeader className="gap-1.5 px-5">
          <CardDescription className="text-xs font-medium text-[#A1A1AA]">
            Batal / Kedaluwarsa
          </CardDescription>
          <CardTitle className="font-mono text-2xl font-semibold tabular-nums text-[#D4D4D8] @[250px]/card:text-3xl">
            {stats.closedCount}
          </CardTitle>
        </CardHeader>
      </Card>
    </div>
  );
}
