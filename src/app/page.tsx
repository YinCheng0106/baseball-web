import Link from "next/link";
import { Button } from "@/components/ui/8bit/button";
import { Badge } from "@/components/ui/8bit/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/8bit/card";
import { Separator } from "@/components/ui/8bit/separator";
import { Navbar } from "@/components/navbar";
import { StandingsSection } from "@/components/standings-section";

const todayGames = [
  {
    id: 1,
    status: "進行中",
    inning: "5 局上",
    away: { name: "中信兄弟", score: 3 },
    home: { name: "樂天桃猿", score: 2 },
    venue: "桃園國際棒球場",
    time: "18:35",
  },
  {
    id: 2,
    status: "進行中",
    inning: "3 局下",
    away: { name: "味全龍", score: 1 },
    home: { name: "統一獅", score: 0 },
    venue: "台南市立棒球場",
    time: "18:35",
  },
  {
    id: 3,
    status: "尚未開始",
    inning: "",
    away: { name: "台鋼雄鷹", score: 0 },
    home: { name: "富邦悍將", score: 0 },
    venue: "新莊棒球場",
    time: "18:35",
  },
];

const recentNews = [
  {
    id: 1,
    title: "林安可延續火燙手感 單場雙響砲助統一獅大勝",
    date: "2026/03/10",
    category: "賽事",
  },
  {
    id: 2,
    title: "中信兄弟洋投布里悍完投九局 繳出本季最佳表現",
    date: "2026/03/09",
    category: "球員",
  },
  {
    id: 3,
    title: "味全龍張育成本季第七轟 打點數追平聯盟紀錄",
    date: "2026/03/09",
    category: "紀錄",
  },
  {
    id: 4,
    title: "樂天桃猿宣布新洋將加盟 補強牛棚戰力",
    date: "2026/03/08",
    category: "交易",
  },
];

export default function Page() {
  return (
    <div className="min-h-svh bg-background">
      <Navbar />

      {/* Hero Section */}
      {/*<section className="border-b-4 border-dashed border-foreground/30 dark:border-ring/30 px-4 py-12 md:py-20">
        <div className="mx-auto max-w-6xl text-center">
          <div className="mb-6 text-5xl md:text-7xl">&#9918;</div>
          <h1 className="retro mb-4 text-2xl md:text-4xl">
            CPBL 中華職棒
          </h1>
          <p className="retro mx-auto mb-8 max-w-lg text-xs text-muted-foreground md:text-sm">
            2026 賽季即將開始！
          </p>
          <div className="flex items-center justify-center gap-4">
            <Button asChild>
              <Link href="/schedule">查看賽程</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/teams">球隊資訊</Link>
            </Button>
          </div>
        </div>
      </section>*/}

      {/* Today's Games */}
      <section className="px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="retro text-lg md:text-xl">今日賽事</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {todayGames.map((game) => (
              <Card key={game.id}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <Badge
                      variant={
                        game.status === "進行中" ? "default" : "secondary"
                      }
                      className={`text-md ${game.status === "進行中" ? "animate-pulse bg-red-500 text-white" : ""}`}
                    >
                      {game.status === "進行中"
                        ? `LIVE ${game.inning}`
                        : game.time}
                    </Badge>
                  </div>
                  <CardDescription className="mt-1 text-xs">
                    {game.venue}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="retro text-lg">{game.away.name}</span>
                      <span className="retro text-lg font-bold">
                        {game.status !== "尚未開始" ? game.away.score : "-"}
                      </span>
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <span className="retro text-lg">{game.home.name}</span>
                      <span className="retro text-lg font-bold">
                        {game.status !== "尚未開始" ? game.home.score : "-"}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4">
        <Separator />
      </div>

      {/* Standings & Stats */}
      <section className="px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <h2 className="retro mb-6 text-lg md:text-xl">聯盟數據</h2>
          <StandingsSection />
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4">
        <Separator />
      </div>

      {/* Recent News */}
      <section className="px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="retro text-lg md:text-xl">最新消息</h2>
            <Button variant="ghost" size="sm" className="text-xs" asChild>
              <Link href="/news">查看更多 &rarr;</Link>
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {recentNews.map((news) => (
              <Card key={news.id}>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {news.category}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {news.date}
                    </span>
                  </div>
                  <CardTitle className="text-md leading-relaxed">
                    {news.title}
                  </CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-4 border-dashed border-foreground/30 dark:border-ring/30 px-4 py-8">
        <div className="mx-auto max-w-6xl text-center">
          <p className="retro text-xs text-muted-foreground">
            &#9918; CPBL Fan Site &middot; 非官方棒球資訊平台
          </p>
          <p className="mt-2 text-[10px] text-muted-foreground">
            (按 <kbd className="rounded border px-1">d</kbd> 切換深色模式)
          </p>
        </div>
      </footer>
    </div>
  );
}
