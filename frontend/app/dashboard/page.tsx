"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { VerificationStatusCard } from "@/components/chrono/verification-status-card";
import { AgeBandBar } from "@/components/chrono/age-band-bar";
import { ConnectedAppsTable } from "@/components/chrono/connected-apps-table";
import { PrivacyControlsCard } from "@/components/chrono/privacy-controls-card";
import { VerificationTrendChart } from "@/components/chrono/charts/verification-trend-chart";
import { WeeklyActivityChart } from "@/components/chrono/charts/weekly-activity-chart";
import { AgeBandChart } from "@/components/chrono/charts/age-band-chart";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { BorderBeam } from "@/components/magicui/border-beam";
import { AnimatedList } from "@/components/magicui/animated-list";
import { platformMetrics, recentNotifications } from "@/lib/dashboard-data";
import { useAppState } from "@/lib/app-context";
import { useAuth } from "@/lib/context/auth-context";
import { ageToAgeBand } from "@/lib/types";
import {
  Grid3X3,
  Unlink,
  Clock,
  ShieldCheck,
  TrendingUp,
  TrendingDown,
  Activity,
  Bell,
  ArrowUpRight,
  Zap,
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.4, ease: "easeOut" as const },
  }),
};

/* -- Notification Item -- */
function NotificationItem({
  name,
  description,
  icon,
  color,
}: {
  name: string;
  description: string;
  icon: string;
  color: string;
}) {
  return (
    <figure className="relative flex w-full cursor-pointer items-center gap-3 rounded-xl border border-border/50 bg-card p-3 transition-all hover:bg-accent/50">
      <div
        className="flex h-9 w-9 items-center justify-center rounded-xl text-base"
        style={{ backgroundColor: `${color}15` }}
      >
        {icon}
      </div>
      <div className="flex-1 overflow-hidden">
        <p className="text-sm font-medium truncate">{name}</p>
        <p className="text-xs text-muted-foreground truncate">{description}</p>
      </div>
    </figure>
  );
}

/* -- Stats Card -- */
function StatCard({
  title,
  value,
  suffix,
  icon: Icon,
  iconColor,
  iconBg,
  trend,
  trendLabel,
  featured,
  delay,
}: {
  title: string;
  value: number;
  suffix?: string;
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
  trend?: "up" | "down";
  trendLabel?: string;
  featured?: boolean;
  delay: number;
}) {
  return (
    <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={delay}>
      <Card className="relative overflow-hidden transition-all hover:shadow-md">
        {featured && (
          <BorderBeam
            size={250}
            duration={12}
            colorFrom="hsl(230, 80%, 56%)"
            colorTo="hsl(263, 70%, 50%)"
          />
        )}
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className={`rounded-lg p-2.5 ${iconBg}`}>
              <Icon className={`h-5 w-5 ${iconColor}`} />
            </div>
            {trend && (
              <div
                className={`flex items-center gap-1 text-xs font-medium ${
                  trend === "up" ? "text-emerald-600" : "text-red-500"
                }`}
              >
                {trend === "up" ? (
                  <TrendingUp className="h-3.5 w-3.5" />
                ) : (
                  <TrendingDown className="h-3.5 w-3.5" />
                )}
                {trendLabel}
              </div>
            )}
          </div>
          <div className="mt-3">
            <p className="text-2xl font-bold">
              <NumberTicker value={value} />
              {suffix && <span className="text-lg text-muted-foreground">{suffix}</span>}
            </p>
            <p className="text-sm text-muted-foreground">{title}</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function OverviewPage() {
  const { serviceTokens } = useAppState();
  const { user } = useAuth();

  const activeCount = serviceTokens.length;
  const ageBand = user ? ageToAgeBand(user.age) : null;
  const isVerified = ageBand !== null;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Header */}
      <motion.div
        className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        custom={0}
      >
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Good morning, {user?.username || "User"}
          </h1>
          <p className="text-muted-foreground">
            {isVerified
              ? "Your verification is active and up to date."
              : "Complete verification to start connecting apps."}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {isVerified ? (
            <Badge variant="outline" className="gap-1.5 border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Verified
            </Badge>
          ) : (
            <Badge variant="outline" className="gap-1.5 border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-400">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              Not Verified
            </Badge>
          )}
          {user?.id_verified && (
            <Badge variant="secondary" className="text-xs">ID Verified</Badge>
          )}
          {user?.face_verified && (
            <Badge variant="secondary" className="text-xs">Face Verified</Badge>
          )}
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Active Connections"
          value={activeCount}
          icon={Grid3X3}
          iconColor="text-primary"
          iconBg="bg-primary/10"
          trend="up"
          trendLabel="+2 this week"
          featured
          delay={1}
        />
        <StatCard
          title="Revoked This Month"
          value={0}
          icon={Unlink}
          iconColor="text-red-500"
          iconBg="bg-red-500/10"
          delay={2}
        />
        <StatCard
          title="Band Checks Today"
          value={platformMetrics.bandChecksToday}
          icon={ShieldCheck}
          iconColor="text-emerald-600"
          iconBg="bg-emerald-500/10"
          trend="up"
          trendLabel="+12%"
          delay={3}
        />
        <StatCard
          title="Avg Verification"
          value={platformMetrics.avgVerificationTime}
          suffix="s"
          icon={Zap}
          iconColor="text-amber-500"
          iconBg="bg-amber-500/10"
          trend="down"
          trendLabel="-0.3s"
          delay={4}
        />
      </div>

      {/* Verification + Age Band */}
      <motion.div
        className="grid gap-6 md:grid-cols-2"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        custom={5}
      >
        <VerificationStatusCard
          ageBand={ageBand}
          lastVerified={isVerified ? new Date().toISOString() : undefined}
          idVerified={user?.id_verified}
          faceVerified={user?.face_verified}
          age={user?.age}
        />
        <Card>
          <CardContent className="pt-6">
            <AgeBandBar currentBand={ageBand || "18_21"} />
          </CardContent>
        </Card>
      </motion.div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-3">
        <motion.div
          className="lg:col-span-2"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={6}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div>
                <CardTitle className="text-base">Platform Growth</CardTitle>
                <p className="text-xs text-muted-foreground">
                  Verifications & connections over 6 months
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  Verifications
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Connections
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <VerificationTrendChart />
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={7}>
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Age Band Distribution</CardTitle>
              <p className="text-xs text-muted-foreground">
                Platform-wide user breakdown
              </p>
            </CardHeader>
            <CardContent className="flex items-center justify-center pt-2">
              <AgeBandChart />
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Activity Chart + Notifications */}
      <div className="grid gap-6 lg:grid-cols-3">
        <motion.div
          className="lg:col-span-2"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={8}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div>
                <CardTitle className="text-base">Weekly Activity</CardTitle>
                <p className="text-xs text-muted-foreground">
                  App events over the past 7 days
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  Linked
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Verified
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-red-500" />
                  Revoked
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <WeeklyActivityChart />
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={9}>
          <Card className="h-full">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div>
                <CardTitle className="text-base flex items-center gap-2">
                  <Bell className="h-4 w-4" />
                  Notifications
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="relative h-[280px] overflow-hidden">
                <AnimatedList delay={2000}>
                  {recentNotifications.map((notification, idx) => (
                    <NotificationItem key={idx} {...notification} />
                  ))}
                </AnimatedList>
                <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-card to-transparent" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Privacy Controls */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={10}>
        <PrivacyControlsCard />
      </motion.div>

      {/* Connected Apps */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={11}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">Connected Apps</h2>
          <Link
            href="/dashboard/apps"
            className="flex items-center gap-1 text-sm text-primary hover:underline"
          >
            View all
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <ConnectedAppsTable tokens={serviceTokens} compact />
      </motion.div>
    </div>
  );
}
