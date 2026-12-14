"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  RotateCcw,
  ShieldAlert,
  Wallet,
} from "lucide-react";

type Currency = "VND" | "USD";
type StrategyMode = "multiplier" | "recover";

interface MartingaleRound {
  round: number;
  stake: number;
  totalRisk: number;
  payout: number;
  netIfWin: number;
  remainingIfLose: number;
  affordable: boolean;
}

const MAX_ROUNDS = 20;

const parsePositiveNumber = (value: string) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
};

export default function MartingaleCalculator() {
  const [bankroll, setBankroll] = useState("10000000");
  const [initialStake, setInitialStake] = useState("100000");
  const [odds, setOdds] = useState("2");
  const [multiplier, setMultiplier] = useState("2");
  const [rounds, setRounds] = useState("8");
  const [currency, setCurrency] = useState<Currency>("VND");
  const [mode, setMode] = useState<StrategyMode>("multiplier");

  const calculation = useMemo(() => {
    const capital = parsePositiveNumber(bankroll);
    const firstStake = parsePositiveNumber(initialStake);
    const decimalOdds = parsePositiveNumber(odds);
    const fixedMultiplier = parsePositiveNumber(multiplier);
    const roundCount = Math.min(
      Math.max(Math.floor(parsePositiveNumber(rounds) || 1), 1),
      MAX_ROUNDS,
    );

    if (
      !capital ||
      !firstStake ||
      decimalOdds <= 1 ||
      (mode === "multiplier" && fixedMultiplier <= 1)
    ) {
      return { rows: [] as MartingaleRound[], targetProfit: 0 };
    }

    const targetProfit = firstStake * (decimalOdds - 1);
    const rows: MartingaleRound[] = [];
    let previousLosses = 0;

    for (let index = 0; index < roundCount; index += 1) {
      const stake =
        index === 0
          ? firstStake
          : mode === "multiplier"
            ? firstStake * fixedMultiplier ** index
            : (previousLosses + targetProfit) / (decimalOdds - 1);
      const totalRisk = previousLosses + stake;
      const payout = stake * decimalOdds;

      rows.push({
        round: index + 1,
        stake,
        totalRisk,
        payout,
        netIfWin: payout - totalRisk,
        remainingIfLose: capital - totalRisk,
        affordable: totalRisk <= capital,
      });

      previousLosses = totalRisk;
    }

    return { rows, targetProfit };
  }, [bankroll, initialStake, odds, multiplier, rounds, mode]);

  const formatMoney = (value: number) =>
    new Intl.NumberFormat(currency === "VND" ? "vi-VN" : "en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: currency === "VND" ? 0 : 2,
    }).format(value);

  const totalRequired = calculation.rows.at(-1)?.totalRisk ?? 0;
  const affordableRounds = calculation.rows.filter((row) => row.affordable).length;
  const capital = parsePositiveNumber(bankroll);
  const riskPercent = capital > 0 ? (totalRequired / capital) * 100 : 0;
  const isInvalid = calculation.rows.length === 0;

  const reset = () => {
    setBankroll("10000000");
    setInitialStake("100000");
    setOdds("2");
    setMultiplier("2");
    setRounds("8");
    setCurrency("VND");
    setMode("multiplier");
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-violet-100 p-2.5 text-violet-600">
                <Calculator className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-800">Công cụ tính Martingale</h1>
                <p className="mt-1 text-sm text-slate-500">
                  Mô phỏng số vốn cần dùng và lời/lỗ tại từng vòng.
                </p>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
          >
            <RotateCcw className="h-4 w-4" />
            Đặt lại
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 rounded-xl bg-slate-100 p-1 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setMode("multiplier")}
            className={`rounded-lg px-4 py-3 text-left transition ${
              mode === "multiplier"
                ? "bg-white text-violet-700 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <span className="block font-semibold">Nhân hệ số cố định</span>
            <span className="mt-0.5 block text-xs opacity-80">Martingale truyền thống, thường là x2.</span>
          </button>
          <button
            type="button"
            onClick={() => setMode("recover")}
            className={`rounded-lg px-4 py-3 text-left transition ${
              mode === "recover"
                ? "bg-white text-violet-700 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <span className="block font-semibold">Tự động gỡ vốn</span>
            <span className="mt-0.5 block text-xs opacity-80">Tự tính cược để bù lỗ và giữ mức lời ban đầu.</span>
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
          <label className="space-y-1.5 lg:col-span-2">
            <span className="text-sm font-medium text-slate-600">Tổng ngân sách</span>
            <div className="flex overflow-hidden rounded-xl border border-slate-200 bg-white focus-within:border-violet-400 focus-within:ring-2 focus-within:ring-violet-100">
              <input
                type="number"
                min="0"
                value={bankroll}
                onChange={(event) => setBankroll(event.target.value)}
                className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-slate-800 outline-none"
              />
              <select
                value={currency}
                onChange={(event) => setCurrency(event.target.value as Currency)}
                className="border-l border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-slate-600 outline-none"
              >
                <option value="VND">VND</option>
                <option value="USD">USD</option>
              </select>
            </div>
          </label>

          <label className="space-y-1.5">
            <span className="text-sm font-medium text-slate-600">Cược vòng đầu</span>
            <input
              type="number"
              min="0"
              value={initialStake}
              onChange={(event) => setInitialStake(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-800 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
            />
          </label>

          <label className="space-y-1.5">
            <span className="text-sm font-medium text-slate-600">Odds thập phân</span>
            <input
              type="number"
              min="1.01"
              step="0.01"
              value={odds}
              onChange={(event) => setOdds(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-800 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
            />
          </label>

          <label className="space-y-1.5">
            <span className="text-sm font-medium text-slate-600">Số vòng (tối đa {MAX_ROUNDS})</span>
            <input
              type="number"
              min="1"
              max={MAX_ROUNDS}
              value={rounds}
              onChange={(event) => setRounds(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-800 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
            />
          </label>

          {mode === "multiplier" && (
            <label className="space-y-1.5">
              <span className="text-sm font-medium text-slate-600">Hệ số nhân</span>
              <input
                type="number"
                min="1.01"
                step="0.01"
                value={multiplier}
                onChange={(event) => setMultiplier(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-800 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
              />
            </label>
          )}
        </div>

        {isInvalid && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            Ngân sách và tiền cược phải lớn hơn 0; odds phải lớn hơn 1
            {mode === "multiplier" ? " và hệ số nhân cũng phải lớn hơn 1." : "."}
          </div>
        )}
      </div>

      {!isInvalid && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <SummaryCard
              icon={<Wallet className="h-5 w-5" />}
              label="Vốn cần đủ"
              value={formatMoney(totalRequired)}
              tone={totalRequired <= capital ? "emerald" : "rose"}
            />
            <SummaryCard
              icon={<CheckCircle2 className="h-5 w-5" />}
              label="Vòng đủ khả năng"
              value={`${affordableRounds}/${calculation.rows.length} vòng`}
              tone="violet"
            />
            <SummaryCard
              icon={<Calculator className="h-5 w-5" />}
              label="Lợi nhuận mục tiêu"
              value={formatMoney(calculation.targetProfit)}
              tone="blue"
            />
            <SummaryCard
              icon={<ShieldAlert className="h-5 w-5" />}
              label="Rủi ro tối đa"
              value={`${riskPercent.toLocaleString("vi-VN", { maximumFractionDigits: 1 })}% vốn`}
              tone={riskPercent <= 100 ? "amber" : "rose"}
            />
          </div>

          {totalRequired > capital && (
            <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-800">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
              <div className="text-sm">
                <strong>Ngân sách không đủ.</strong> Bạn chỉ theo được {affordableRounds} vòng; cần thêm{" "}
                <strong>{formatMoney(totalRequired - capital)}</strong> để đủ toàn bộ kế hoạch.
              </div>
            </div>
          )}

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 px-5 py-4">
              <h2 className="font-semibold text-slate-800">Chi tiết từng vòng</h2>
              <p className="mt-1 text-xs text-slate-500">
                “Lời nếu thắng” đã trừ toàn bộ tiền thua ở các vòng trước và tiền cược hiện tại.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-[900px] w-full text-sm">
                <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-3">Vòng</th>
                    <th className="px-5 py-3 text-right">Tiền cược</th>
                    <th className="px-5 py-3 text-right">Tổng vốn đã mạo hiểm</th>
                    <th className="px-5 py-3 text-right">Tiền nhận về</th>
                    <th className="px-5 py-3 text-right">Lời nếu thắng</th>
                    <th className="px-5 py-3 text-right">Vốn còn nếu thua</th>
                    <th className="px-5 py-3 text-center">Trạng thái</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {calculation.rows.map((row) => (
                    <tr key={row.round} className={row.affordable ? "hover:bg-slate-50" : "bg-rose-50/60"}>
                      <td className="px-5 py-3.5 font-semibold text-slate-700">#{row.round}</td>
                      <td className="px-5 py-3.5 text-right font-medium text-slate-700">{formatMoney(row.stake)}</td>
                      <td className="px-5 py-3.5 text-right text-slate-600">{formatMoney(row.totalRisk)}</td>
                      <td className="px-5 py-3.5 text-right text-slate-600">{formatMoney(row.payout)}</td>
                      <td className={`px-5 py-3.5 text-right font-semibold ${row.netIfWin >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                        {row.netIfWin >= 0 ? "+" : ""}{formatMoney(row.netIfWin)}
                      </td>
                      <td className={`px-5 py-3.5 text-right ${row.remainingIfLose >= 0 ? "text-slate-600" : "font-semibold text-rose-600"}`}>
                        {formatMoney(row.remainingIfLose)}
                      </td>
                      <td className="px-5 py-3.5 text-center">
                        <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                          row.affordable
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-rose-100 text-rose-700"
                        }`}>
                          {row.affordable ? "Đủ vốn" : "Vượt vốn"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" />
            <p>
              Martingale không loại bỏ rủi ro: chuỗi thua liên tiếp làm tiền cược tăng rất nhanh. Bảng này chỉ là mô phỏng,
              không phải cam kết lợi nhuận.
            </p>
          </div>
        </>
      )}
    </div>
  );
}

function SummaryCard({
  icon,
  label,
  value,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  tone: "emerald" | "rose" | "violet" | "blue" | "amber";
}) {
  const tones = {
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-200",
    rose: "bg-rose-50 text-rose-700 border-rose-200",
    violet: "bg-violet-50 text-violet-700 border-violet-200",
    blue: "bg-blue-50 text-blue-700 border-blue-200",
    amber: "bg-amber-50 text-amber-700 border-amber-200",
  };

  return (
    <div className={`rounded-2xl border p-4 ${tones[tone]}`}>
      <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide opacity-80">
        {icon}
        {label}
      </div>
      <div className="mt-2 break-words text-xl font-bold">{value}</div>
    </div>
  );
}
