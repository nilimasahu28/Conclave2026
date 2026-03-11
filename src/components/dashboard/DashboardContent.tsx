"use client";

import { useState, useEffect, useCallback } from "react";
import StatCard from "@/components/dashboard/StatCard";
import CityTable from "@/components/dashboard/CityTable";
import ProductStatsTable from "@/components/dashboard/ProductStatsTable";
import DealerList from "@/components/dashboard/DealerList";
import type { AnalyticsData } from "@/types";

const POLL_INTERVAL = 15_000;

export default function DashboardContent() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [error, setError] = useState(false);

  const fetchAnalytics = useCallback(async () => {
    try {
      const res = await fetch("/api/analytics");
      if (!res.ok) throw new Error("Failed");
      const json: AnalyticsData = await res.json();
      setData(json);
      setLastUpdated(new Date());
      setError(false);
    } catch {
      setError(true);
    }
  }, []);

  useEffect(() => {
    fetchAnalytics();
    const interval = setInterval(fetchAnalytics, POLL_INTERVAL);
    return () => clearInterval(interval);
  }, [fetchAnalytics]);

  return (
    <>
      {lastUpdated && (
        <p className="text-xs text-gray-400 self-end">
          Last updated:{" "}
          {lastUpdated.toLocaleTimeString("en-IN", { timeStyle: "short" })}
          &nbsp;· auto-refreshes every 15s
        </p>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 text-sm">
          Could not load analytics. Retrying...
        </div>
      )}

      {data && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard
              label="Total Orders"
              value={data.totalOrders}
              color="bg-yellow-400"
            />
            <StatCard
              label="Total Dealers"
              value={data.totalDealers}
              color="bg-blue-100"
            />
            <StatCard
              label="Total Units Ordered"
              value={data.totalUnits}
              color="bg-green-100"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-base font-bold text-gray-800 mb-4">
                Orders by City
              </h2>
              <CityTable cityStats={data.cityStats} />
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-base font-bold text-gray-800 mb-4">
                Product Interest
              </h2>
              <ProductStatsTable productStats={data.productStats} />
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-base font-bold text-gray-800 mb-4">
              Dealer Registrations ({data.dealers.length})
            </h2>
            <DealerList dealers={data.dealers} />
          </div>
        </>
      )}

      {!data && !error && (
        <div className="flex justify-center py-20">
          <p className="text-gray-400 text-sm">Loading dashboard...</p>
        </div>
      )}
    </>
  );
}
