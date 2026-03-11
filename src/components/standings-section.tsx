"use client";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/8bit/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/8bit/table";

const standingsData = [
  {
    rank: 1,
    team: "中信兄弟",
    wins: 15,
    losses: 8,
    ties: 1,
    pct: ".652",
    gb: "-",
    streak: "W3",
  },
  {
    rank: 2,
    team: "樂天桃猿",
    wins: 14,
    losses: 9,
    ties: 0,
    pct: ".609",
    gb: "1.0",
    streak: "W1",
  },
  {
    rank: 3,
    team: "統一獅",
    wins: 12,
    losses: 11,
    ties: 1,
    pct: ".522",
    gb: "3.0",
    streak: "L2",
  },
  {
    rank: 4,
    team: "味全龍",
    wins: 11,
    losses: 12,
    ties: 0,
    pct: ".478",
    gb: "4.0",
    streak: "W2",
  },
  {
    rank: 5,
    team: "富邦悍將",
    wins: 10,
    losses: 14,
    ties: 1,
    pct: ".417",
    gb: "5.5",
    streak: "L1",
  },
  {
    rank: 6,
    team: "台鋼雄鷹",
    wins: 8,
    losses: 16,
    ties: 1,
    pct: ".333",
    gb: "7.5",
    streak: "L4",
  },
];

const pitchingLeaders = [
  { rank: 1, name: "布里悍", team: "中信兄弟", era: "1.85", ip: "43.2", so: 52 },
  { rank: 2, name: "伍鐸", team: "統一獅", era: "2.15", ip: "37.2", so: 41 },
  { rank: 3, name: "索乘", team: "樂天桃猿", era: "2.48", ip: "40.0", so: 45 },
  { rank: 4, name: "邦乘", team: "味全龍", era: "2.93", ip: "36.2", so: 38 },
  { rank: 5, name: "鋼拉", team: "台鋼雄鷹", era: "3.12", ip: "34.2", so: 33 },
];

const battingLeaders = [
  { rank: 1, name: "林安可", team: "統一獅", avg: ".385", hr: 8, rbi: 25 },
  { rank: 2, name: "陳傑憲", team: "統一獅", avg: ".362", hr: 3, rbi: 18 },
  { rank: 3, name: "林立", team: "樂天桃猿", avg: ".345", hr: 6, rbi: 22 },
  { rank: 4, name: "岳東華", team: "中信兄弟", avg: ".338", hr: 5, rbi: 19 },
  { rank: 5, name: "張育成", team: "味全龍", avg: ".325", hr: 7, rbi: 23 },
];

export function StandingsSection() {
  return (
    <Tabs defaultValue="standings" className="w-full">
      <TabsList className="w-full">
        <TabsTrigger value="standings" className="flex-1">
          聯盟排名
        </TabsTrigger>
        <TabsTrigger value="batting" className="flex-1">
          打擊排行
        </TabsTrigger>
        <TabsTrigger value="pitching" className="flex-1">
          投手排行
        </TabsTrigger>
      </TabsList>

      <TabsContent value="standings" className="flex items-center justify-center mt-4">
        <div>
          <Table className="w-full text-sm">
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">#</TableHead>
                <TableHead>球隊</TableHead>
                <TableHead className="text-center">勝</TableHead>
                <TableHead className="text-center">敗</TableHead>
                <TableHead className="text-center">和</TableHead>
                <TableHead className="text-center">勝率</TableHead>
                <TableHead className="text-center">勝差</TableHead>
                <TableHead className="text-center">連勝敗</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {standingsData.map((team) => (
                <TableRow key={team.team}>
                  <TableCell className="font-bold">{team.rank}</TableCell>
                  <TableCell>{team.team}</TableCell>
                  <TableCell className="text-center">{team.wins}</TableCell>
                  <TableCell className="text-center">{team.losses}</TableCell>
                  <TableCell className="text-center">{team.ties}</TableCell>
                  <TableCell className="text-center">{team.pct}</TableCell>
                  <TableCell className="text-center">{team.gb}</TableCell>
                  <TableCell className="text-center">
                    <span
                      className={
                        team.streak.startsWith("W")
                          ? "text-green-500"
                          : "text-red-500"
                      }
                    >
                      {team.streak}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </TabsContent>

      <TabsContent value="batting" className="flex items-center justify-center mt-4">
        <div>
          <Table className="w-full text-sm">
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">#</TableHead>
                <TableHead>球員</TableHead>
                <TableHead>球隊</TableHead>
                <TableHead className="text-center">打擊率</TableHead>
                <TableHead className="text-center">全壘打</TableHead>
                <TableHead className="text-center">打點</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {battingLeaders.map((player) => (
                <TableRow key={player.name}>
                  <TableCell className="font-bold">{player.rank}</TableCell>
                  <TableCell>{player.name}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {player.team}
                  </TableCell>
                  <TableCell className="text-center">{player.avg}</TableCell>
                  <TableCell className="text-center">{player.hr}</TableCell>
                  <TableCell className="text-center">{player.rbi}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </TabsContent>

      <TabsContent value="pitching" className="flex items-center justify-center mt-4">
        <div>
          <Table className="w-full text-sm">
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">#</TableHead>
                <TableHead>球員</TableHead>
                <TableHead>球隊</TableHead>
                <TableHead className="text-center">ERA</TableHead>
                <TableHead className="text-center">投球局數</TableHead>
                <TableHead className="text-center">三振</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pitchingLeaders.map((player) => (
                <TableRow key={player.name}>
                  <TableCell className="font-bold">{player.rank}</TableCell>
                  <TableCell>{player.name}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {player.team}
                  </TableCell>
                  <TableCell className="text-center">{player.era}</TableCell>
                  <TableCell className="text-center">{player.ip}</TableCell>
                  <TableCell className="text-center">{player.so}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </TabsContent>
    </Tabs>
  );
}
