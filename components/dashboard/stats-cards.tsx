"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Trophy, Sword as Swords, TrendingUp } from "lucide-react";

interface StatsCardsProps {
  stats: {
    totalUsers: number;
    activeTournaments: number;
    totalMatches: number;
    platformGrowth: number;
  };
}

export function StatsCards({ stats }: StatsCardsProps) {
  const cardData = [
    { title: "Total Players", value: stats.totalUsers.toLocaleString(), icon: Users, change: "+12%", color: "text-blue-400" },
    { title: "Active Tournaments", value: stats.activeTournaments.toString(), icon: Trophy, change: "+5%", color: "text-yellow-400" },
    { title: "Matches Today", value: stats.totalMatches.toLocaleString(), icon: Swords, change: "+8%", color: "text-red-400" },
    { title: "Platform Growth", value: `${stats.platformGrowth}%`, icon: TrendingUp, change: "+3%", color: "text-green-400" },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cardData.map((stat, index) => (
        <motion.div key={stat.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: index * 0.08 }}>
          <Card className="bg-gradient-to-br from-zinc-900 to-zinc-800 border-zinc-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-zinc-300">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <p className="text-xs text-green-400">{stat.change} from last month</p>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}

