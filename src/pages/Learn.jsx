import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  ChevronDown, 
  ChevronUp, 
  Check, 
  ArrowRight, 
  ArrowLeft,
  Sparkles,
  BookOpen,
  HelpCircle,
  TrendingUp,
  Spline,
  Boxes
} from 'lucide-react';
import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine,
  ScatterChart, Scatter, ResponsiveContainer
} from 'recharts';
import { getProgress, addXP, completeLesson } from '../utils/progress';
import { TOPICS, PRACTICE_DATA } from '../data/content';
import { playSuccess, playError } from '../utils/sounds';

// ===================== STATISTIKA REGRESI DATA & COMPONENT =====================
const scatterData = [
  { x: 1, y: 2 }, { x: 2, y: 4 }, { x: 3, y: 5 }, { x: 4, y: 7 }, { x: 5, y: 9 },
];
const regressionLine = [
  { x: 0, y: 0.6 }, { x: 1, y: 2.2 }, { x: 2, y: 3.8 }, { x: 3, y: 5.4 }, { x: 4, y: 7.0 }, { x: 5, y: 8.6 }, { x: 6, y: 10.2 },
];

function StatistikaContent({ step }) {
  const [expanded1, setExpanded1] = useState(false);
  const [expanded2, setExpanded2] = useState(false);

  const sections = [
    // Step 0: Pengenalan
    <div key="intro" className="space-y-6">
      <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 shadow-xs">
        <div className="inline-block px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 text-xs font-semibold mb-3">
          Pengenalan Materi
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-3">
          Apa itu Statistika Regresi Linear?
        </h3>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
          Regresi linear sederhana digunakan untuk <strong>memprediksi nilai suatu variabel terikat (Y)</strong> berdasarkan 
          variabel bebas (X). Misalnya, memperkirakan nilai ujian siswa berdasarkan durasi jam belajarnya.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
          <div className="text-xs font-bold text-indigo-700 uppercase tracking-wider mb-1.5">
            Variabel Bebas (X)
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Variabel independen yang dapat kita atur atau amati secara langsung nilainya.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
          <div className="text-xs font-bold text-indigo-700 uppercase tracking-wider mb-1.5">
            Variabel Terikat (Y)
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Variabel dependen yang nilainya dipengaruhi oleh X dan menjadi target prediksi.
          </p>
        </div>
      </div>

      <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Visualisasi Grafik</span>
            <h4 className="text-sm font-bold text-slate-900">Diagram Pencar (Scatter Plot)</h4>
          </div>
          <span className="text-xs font-medium px-2 py-1 rounded-md bg-slate-100 text-slate-600">5 Titik Data</span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 10, right: 20, bottom: 20, left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="x" name="X" tick={{ fontSize: 12, fill: '#64748B' }} tickLine={false} axisLine={{ stroke: '#CBD5E1' }} />
              <YAxis dataKey="y" name="Y" tick={{ fontSize: 12, fill: '#64748B' }} tickLine={false} axisLine={{ stroke: '#CBD5E1' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#FFFFFF', borderRadius: '10px', border: '1px solid #E2E8F0', fontSize: '12px' }} 
                cursor={{ strokeDasharray: '3 3', stroke: '#94A3B8' }} 
              />
              <Scatter data={scatterData} fill="#4F46E5" shape="circle" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
        <p className="text-center text-xs text-slate-400 mt-2 font-medium">
          Setiap titik merepresentasikan pasangan data pengamatan (X, Y).
        </p>
      </div>
    </div>,

    // Step 1: Rumus
    <div key="rumus" className="space-y-4">
      <div className="rounded-2xl bg-indigo-50/70 border border-indigo-100 p-5">
        <h3 className="text-base font-bold text-indigo-900 mb-1">Rumus Regresi Linear Sederhana</h3>
        <p className="text-xs text-indigo-700">
          Metode kuadrat terkecil (Ordinary Least Squares) menghasilkan garis lurus terbaik yang meminimalkan simpangan data.
        </p>
      </div>

      {[
        {
          label: 'Persamaan Garis Regresi',
          formula: '\\hat{Y} = a + bX',
          terms: [
            { sym: '\\hat{Y}', desc: 'Nilai prediksi variabel terikat' },
            { sym: 'a', desc: 'Konstanta intersep (titik potong sumbu Y saat X = 0)' },
            { sym: 'b', desc: 'Koefisien regresi (kemiringan / gradien garis)' },
            { sym: 'X', desc: 'Nilai variabel bebas' },
          ],
        },
        {
          label: 'Koefisien Kemiringan (b)',
          formula: 'b = \\frac{n\\sum XY - (\\sum X)(\\sum Y)}{n\\sum X^2 - (\\sum X)^2}',
          terms: [
            { sym: 'n', desc: 'Jumlah pasangan data sampel' },
            { sym: '\\sum XY', desc: 'Jumlah perkalian nilai X dan Y' },
            { sym: '\\sum X^2', desc: 'Jumlah dari kuadrat nilai X' },
          ],
        },
        {
          label: 'Konstanta Intersep (a)',
          formula: 'a = \\bar{Y} - b\\bar{X}',
          terms: [
            { sym: '\\bar{Y}', desc: 'Rata-rata variabel Y (\\sum Y / n)' },
            { sym: '\\bar{X}', desc: 'Rata-rata variabel X (\\sum X / n)' },
          ],
        },
      ].map((item, i) => (
        <div key={i} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            {item.label}
          </div>
          <div className="py-2.5 px-4 rounded-xl bg-slate-50 border border-slate-100 my-2 text-center overflow-x-auto">
            <BlockMath math={item.formula} />
          </div>
          <div className="space-y-1 mt-3 pt-3 border-t border-slate-100">
            {item.terms.map((t, idx) => (
              <div key={idx} className="flex items-baseline gap-2.5 text-xs text-slate-600">
                <span className="font-mono text-slate-900 font-semibold min-w-[28px]">
                  <InlineMath math={t.sym} />
                </span>
                <span className="text-slate-300">:</span>
                <span>{t.desc}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>,

    // Step 2: Contoh Soal
    <div key="contoh" className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-slate-900">Contoh Soal dan Pembahasan</h3>
        <span className="text-xs font-medium text-slate-400">2 Soal Bertahap</span>
      </div>

      {/* Contoh 1 */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
        <div className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1">Contoh Soal 1</div>
        <h4 className="text-sm sm:text-base font-bold text-slate-900 mb-3">
          Menentukan Persamaan Garis Regresi dari Data Tabel
        </h4>

        <div className="overflow-x-auto mb-4 rounded-xl border border-slate-200">
          <table className="w-full text-xs text-center border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                <th className="py-2 px-3">X</th>
                <th className="py-2 px-3">Y</th>
                <th className="py-2 px-3">XY</th>
                <th className="py-2 px-3">X²</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 font-mono">
              <tr><td className="py-2 px-3">1</td><td className="py-2 px-3">3</td><td className="py-2 px-3">3</td><td className="py-2 px-3">1</td></tr>
              <tr><td className="py-2 px-3">2</td><td className="py-2 px-3">5</td><td className="py-2 px-3">10</td><td className="py-2 px-3">4</td></tr>
              <tr><td className="py-2 px-3">3</td><td className="py-2 px-3">7</td><td className="py-2 px-3">21</td><td className="py-2 px-3">9</td></tr>
              <tr><td className="py-2 px-3">4</td><td className="py-2 px-3">9</td><td className="py-2 px-3">36</td><td className="py-2 px-3">16</td></tr>
              <tr><td className="py-2 px-3">5</td><td className="py-2 px-3">11</td><td className="py-2 px-3">55</td><td className="py-2 px-3">25</td></tr>
              <tr className="bg-slate-100/80 font-bold text-slate-900">
                <td className="py-2 px-3">ΣX = 15</td>
                <td className="py-2 px-3">ΣY = 35</td>
                <td className="py-2 px-3">ΣXY = 125</td>
                <td className="py-2 px-3">ΣX² = 55</td>
              </tr>
            </tbody>
          </table>
        </div>

        <button
          onClick={() => setExpanded1(!expanded1)}
          className="w-full flex items-center justify-between p-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors btn-press"
        >
          <span>{expanded1 ? 'Sembunyikan Pembahasan' : 'Lihat Pembahasan Lengkap'}</span>
          {expanded1 ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        <AnimatePresence>
          {expanded1 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mt-4 pt-4 border-t border-slate-100 space-y-3 text-xs text-slate-600"
            >
              <div>
                <p className="font-semibold text-slate-900 mb-1">1. Hitung nilai kemiringan (b):</p>
                <div className="py-2 bg-slate-50 rounded-lg px-3 overflow-x-auto text-center">
                  <BlockMath math="b = \frac{5(125) - (15)(35)}{5(55) - (15)^2} = \frac{625 - 525}{275 - 225} = \frac{100}{50} = 2" />
                </div>
              </div>

              <div>
                <p className="font-semibold text-slate-900 mb-1">2. Hitung rata-rata dan konstanta (a):</p>
                <div className="py-2 bg-slate-50 rounded-lg px-3 overflow-x-auto text-center">
                  <BlockMath math="\bar{X} = \frac{15}{5} = 3, \quad \bar{Y} = \frac{35}{5} = 7 \implies a = 7 - 2(3) = 1" />
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center justify-between">
                <span className="font-semibold">Persamaan Garis Regresi:</span>
                <span className="font-mono font-bold text-sm">Ŷ = 1 + 2X</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Contoh 2 */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
        <div className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1">Contoh Soal 2</div>
        <h4 className="text-sm sm:text-base font-bold text-slate-900 mb-2">
          Memprediksi Nilai Y Berdasarkan Persamaan Regresi
        </h4>
        <p className="text-xs text-slate-600 leading-relaxed mb-4">
          Diketahui persamaan garis regresi adalah <InlineMath math="\hat{Y} = 1 + 2X" />. Tentukan nilai perkiraan Y jika X = 8.
        </p>

        <button
          onClick={() => setExpanded2(!expanded2)}
          className="w-full flex items-center justify-between p-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors btn-press"
        >
          <span>{expanded2 ? 'Sembunyikan Pembahasan' : 'Lihat Pembahasan Lengkap'}</span>
          {expanded2 ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        <AnimatePresence>
          {expanded2 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mt-4 pt-4 border-t border-slate-100 space-y-3 text-xs text-slate-600"
            >
              <div>
                <p className="font-semibold text-slate-900 mb-1">Substitusikan nilai X = 8 ke dalam rumus regresi:</p>
                <div className="py-2 bg-slate-50 rounded-lg px-3 overflow-x-auto text-center">
                  <BlockMath math="\hat{Y} = 1 + 2(8) = 1 + 16 = 17" />
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center justify-between">
                <span className="font-semibold">Nilai Prediksi Y:</span>
                <span className="font-mono font-bold text-sm">Ŷ = 17</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>,

    null,
  ];

  return sections[step] || null;
}

// ===================== TRANSFORMASI FUNGSI COMPONENT =====================
function TransformasiContent({ step }) {
  const [expanded1, setExpanded1] = useState(false);
  const [expanded2, setExpanded2] = useState(false);
  const [hValue, setHValue] = useState(0);
  const [kValue, setKValue] = useState(0);
  const [aValue, setAValue] = useState(1);

  const baseData = Array.from({ length: 21 }, (_, i) => {
    const x = (i - 10) * 0.5;
    return { x, y: Number((x * x).toFixed(2)) };
  });

  const transformedData = baseData.map(d => ({
    x: d.x,
    y: Number((aValue * Math.pow(d.x - hValue, 2) + kValue).toFixed(2)),
  }));

  const sections = [
    // Step 0: Pengenalan
    <div key="intro" className="space-y-6">
      <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 shadow-xs">
        <div className="inline-block px-2.5 py-1 rounded-md bg-sky-50 text-sky-700 text-xs font-semibold mb-3">
          Pengenalan Materi
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-3">
          Konsep Transformasi Fungsi
        </h3>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
          Transformasi fungsi adalah operasi yang mengubah posisi, arah cermin, atau ukuran grafik fungsi 
          tanpa merusak kurva dasarnya. Terdiri dari <strong>translasi (pergeseran)</strong>, <strong>refleksi (pencerminan)</strong>, 
          dan <strong>dilatasi (perubahan skala)</strong>.
        </p>
      </div>

      {/* Interactive Simulation Bench */}
      <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Simulasi Grafik Langsung</span>
            <h4 className="text-sm font-bold text-slate-900">Ubah Nilai Slider untuk Melihat Perubahan Grafik</h4>
          </div>
          <div className="text-xs font-mono font-bold bg-sky-50 text-sky-700 px-3 py-1.5 rounded-lg border border-sky-100 self-start sm:self-auto">
            g(x) = {aValue}(x {hValue >= 0 ? `- ${hValue}` : `+ ${Math.abs(hValue)}`})² {kValue >= 0 ? `+ ${kValue}` : `- ${Math.abs(kValue)}`}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex justify-between text-xs font-semibold mb-2">
              <span className="text-slate-600">Geser Horizontal (h)</span>
              <span className="text-sky-600 font-bold">{hValue}</span>
            </div>
            <input
              type="range" min={-4} max={4} step={1}
              value={hValue}
              onChange={e => setHValue(Number(e.target.value))}
              className="w-full accent-sky-600 cursor-pointer"
            />
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex justify-between text-xs font-semibold mb-2">
              <span className="text-slate-600">Geser Vertikal (k)</span>
              <span className="text-sky-600 font-bold">{kValue}</span>
            </div>
            <input
              type="range" min={-4} max={4} step={1}
              value={kValue}
              onChange={e => setKValue(Number(e.target.value))}
              className="w-full accent-sky-600 cursor-pointer"
            />
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex justify-between text-xs font-semibold mb-2">
              <span className="text-slate-600">Skala / Dilatasi (a)</span>
              <span className="text-sky-600 font-bold">{aValue}</span>
            </div>
            <input
              type="range" min={-3} max={3} step={0.5}
              value={aValue}
              onChange={e => setAValue(Number(e.target.value))}
              className="w-full accent-sky-600 cursor-pointer"
            />
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart margin={{ top: 10, right: 20, bottom: 20, left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="x" type="number" domain={[-5, 5]} tick={{ fontSize: 11, fill: '#64748B' }} axisLine={{ stroke: '#CBD5E1' }} />
              <YAxis domain={[-6, 10]} tick={{ fontSize: 11, fill: '#64748B' }} axisLine={{ stroke: '#CBD5E1' }} />
              <ReferenceLine y={0} stroke="#94A3B8" strokeWidth={1} />
              <ReferenceLine x={0} stroke="#94A3B8" strokeWidth={1} />
              <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', borderRadius: '10px', border: '1px solid #E2E8F0', fontSize: '12px' }} />
              <Line data={baseData} type="monotone" dataKey="y" stroke="#94A3B8" strokeWidth={1.5} dot={false} strokeDasharray="4 4" name="f(x) Asli" />
              <Line data={transformedData} type="monotone" dataKey="y" stroke="#0284C7" strokeWidth={2.5} dot={false} name="g(x) Hasil" />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-center gap-6 mt-3 text-xs text-slate-500 font-medium">
          <div className="flex items-center gap-2">
            <span className="w-3 h-0.5 bg-slate-400 inline-block border-t border-dashed" />
            <span>Grafik Asli f(x) = x²</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-1 bg-sky-600 inline-block rounded-full" />
            <span>Grafik Hasil Transformasi g(x)</span>
          </div>
        </div>
      </div>
    </div>,

    // Step 1: Rumus
    <div key="rumus" className="space-y-3.5">
      {[
        { label: 'Translasi Vertikal', formula: 'g(x) = f(x) + k', desc: 'k > 0: bergeser ke atas | k < 0: bergeser ke bawah' },
        { label: 'Translasi Horizontal', formula: 'g(x) = f(x - h)', desc: 'h > 0: bergeser ke kanan | h < 0: bergeser ke kiri' },
        { label: 'Refleksi terhadap Sumbu X', formula: 'g(x) = -f(x)', desc: 'Mencerminkan grafik secara terbalik ke atas/bawah' },
        { label: 'Refleksi terhadap Sumbu Y', formula: 'g(x) = f(-x)', desc: 'Mencerminkan grafik ke kiri/kanan' },
        { label: 'Dilatasi Vertikal', formula: 'g(x) = a \\cdot f(x)', desc: '|a| > 1: meregang ke atas | 0 < |a| < 1: memampat vertikal' },
        { label: 'Dilatasi Horizontal', formula: 'g(x) = f(ax)', desc: 'a > 1: menyempit mendatar | 0 < a < 1: melebar mendatar' },
      ].map((item, i) => (
        <div key={i} className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-xs font-bold text-sky-700 uppercase tracking-wider mb-1">{item.label}</div>
            <p className="text-xs text-slate-600">{item.desc}</p>
          </div>
          <div className="py-2 px-3.5 rounded-xl bg-slate-50 border border-slate-100 font-mono text-center shrink-0">
            <InlineMath math={item.formula} />
          </div>
        </div>
      ))}
    </div>,

    // Step 2: Contoh Soal
    <div key="contoh" className="space-y-5">
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
        <div className="text-xs font-bold text-sky-700 uppercase tracking-wider mb-1">Contoh Soal 1</div>
        <h4 className="text-sm sm:text-base font-bold text-slate-900 mb-2">
          Translasi Fungsi Kuadrat
        </h4>
        <p className="text-xs text-slate-600 mb-4">
          Fungsi <InlineMath math="f(x) = x^2" /> digeser 3 satuan ke kanan dan 2 satuan ke atas. Tentukan rumus fungsi barunya.
        </p>

        <button
          onClick={() => setExpanded1(!expanded1)}
          className="w-full flex items-center justify-between p-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors btn-press"
        >
          <span>{expanded1 ? 'Sembunyikan Pembahasan' : 'Lihat Pembahasan Lengkap'}</span>
          {expanded1 ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        <AnimatePresence>
          {expanded1 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mt-4 pt-4 border-t border-slate-100 space-y-3 text-xs text-slate-600"
            >
              <div>
                <p className="font-semibold text-slate-900 mb-1">Gunakan rumus translasi gabungan h = 3 dan k = 2:</p>
                <div className="py-2 bg-slate-50 rounded-lg px-3 overflow-x-auto text-center">
                  <BlockMath math="g(x) = f(x - h) + k = (x - 3)^2 + 2" />
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center justify-between">
                <span className="font-semibold">Persamaan Hasil:</span>
                <span className="font-mono font-bold text-sm">g(x) = (x - 3)² + 2</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
        <div className="text-xs font-bold text-sky-700 uppercase tracking-wider mb-1">Contoh Soal 2</div>
        <h4 className="text-sm sm:text-base font-bold text-slate-900 mb-2">
          Refleksi Fungsi terhadap Sumbu X
        </h4>
        <p className="text-xs text-slate-600 mb-4">
          Fungsi linear <InlineMath math="f(x) = 2x + 3" /> dicerminkan terhadap sumbu X. Tentukan persamaan hasil pencerminan tersebut.
        </p>

        <button
          onClick={() => setExpanded2(!expanded2)}
          className="w-full flex items-center justify-between p-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors btn-press"
        >
          <span>{expanded2 ? 'Sembunyikan Pembahasan' : 'Lihat Pembahasan Lengkap'}</span>
          {expanded2 ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        <AnimatePresence>
          {expanded2 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mt-4 pt-4 border-t border-slate-100 space-y-3 text-xs text-slate-600"
            >
              <div>
                <p className="font-semibold text-slate-900 mb-1">Refleksi terhadap sumbu X membalik nilai tanda y:</p>
                <div className="py-2 bg-slate-50 rounded-lg px-3 overflow-x-auto text-center">
                  <BlockMath math="g(x) = -f(x) = -(2x + 3) = -2x - 3" />
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center justify-between">
                <span className="font-semibold">Persamaan Hasil:</span>
                <span className="font-mono font-bold text-sm">g(x) = -2x - 3</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>,

    null,
  ];

  return sections[step] || null;
}

// ===================== PENCACAHAN & PELUANG COMPONENT =====================
function PencacahanContent({ step }) {
  const [expanded1, setExpanded1] = useState(false);
  const [expanded2, setExpanded2] = useState(false);

  const sections = [
    // Step 0: Pengenalan
    <div key="intro" className="space-y-6">
      <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 shadow-xs">
        <div className="inline-block px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold mb-3">
          Pengenalan Materi
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-3">
          Kaidah Pencacahan dan Peluang
        </h3>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
          Kaidah pencacahan membantu kita menghitung banyaknya cara suatu kejadian dapat terjadi secara efisien 
          tanpa perlu mendata satu per satu kombinasinya.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { title: 'Aturan Penjumlahan', desc: 'Bila pilihan A ATAU pilihan B tidak dapat terjadi bersamaan, banyak pilihan = n(A) + n(B).' },
          { title: 'Aturan Perkalian', desc: 'Bila langkah A DAN langkah B terjadi secara berurutan, banyak pilihan = n(A) × n(B).' },
          { title: 'Permutasi P(n, r)', desc: 'Susunan unsur yang MEMPERHATIKAN urutan (posisi ketua tidak sama dengan wakil: AB ≠ BA).' },
          { title: 'Kombinasi C(n, r)', desc: 'Pemilihan unsur yang TIDAK memperhatikan urutan (anggota tim A dan B sama dengan B dan A).' },
        ].map((item, i) => (
          <div key={i} className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="text-xs font-bold text-emerald-700 uppercase tracking-wider mb-1.5">
              {item.title}
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>,

    // Step 1: Rumus
    <div key="rumus" className="space-y-3.5">
      {[
        { label: 'Faktorial', formula: 'n! = n \\times (n-1) \\times (n-2) \\times \\dots \\times 1', note: 'Definisi aksioma: 0! = 1' },
        { label: 'Permutasi', formula: 'P(n, r) = \\frac{n!}{(n-r)!}', note: 'Urutan penting (posisi/jabatan/peringkat)' },
        { label: 'Kombinasi', formula: 'C(n, r) = \\frac{n!}{r!(n-r)!}', note: 'Urutan tidak penting (kelompok/tim)' },
        { label: 'Peluang Suatu Kejadian A', formula: 'P(A) = \\frac{n(A)}{n(S)}', note: 'n(A): titik sampel A, n(S): ruang sampel semesta' },
        { label: 'Peluang Gabungan Dua Kejadian', formula: 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B)', note: 'Jika saling lepas, P(A ∩ B) = 0' },
        { label: 'Kejadian Saling Bebas', formula: 'P(A \\cap B) = P(A) \\times P(B)', note: 'Terjadinya A tidak mempengaruhi terjadinya B' },
      ].map((item, i) => (
        <div key={i} className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-xs font-bold text-emerald-700 uppercase tracking-wider mb-1">{item.label}</div>
            <p className="text-xs text-slate-500">{item.note}</p>
          </div>
          <div className="py-2 px-3.5 rounded-xl bg-slate-50 border border-slate-100 font-mono text-center shrink-0">
            <InlineMath math={item.formula} />
          </div>
        </div>
      ))}
    </div>,

    // Step 2: Contoh Soal
    <div key="contoh" className="space-y-5">
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
        <div className="text-xs font-bold text-emerald-700 uppercase tracking-wider mb-1">Contoh Soal 1</div>
        <h4 className="text-sm sm:text-base font-bold text-slate-900 mb-2">
          Pemilihan Ketua dan Wakil dengan Permutasi
        </h4>
        <p className="text-xs text-slate-600 mb-4">
          Dari 7 calon siswa, akan dipilih 2 orang untuk menjadi ketua dan wakil ketua. Berapa banyak susunan yang dapat dibentuk?
        </p>

        <button
          onClick={() => setExpanded1(!expanded1)}
          className="w-full flex items-center justify-between p-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors btn-press"
        >
          <span>{expanded1 ? 'Sembunyikan Pembahasan' : 'Lihat Pembahasan Lengkap'}</span>
          {expanded1 ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        <AnimatePresence>
          {expanded1 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mt-4 pt-4 border-t border-slate-100 space-y-3 text-xs text-slate-600"
            >
              <div>
                <p className="font-semibold text-slate-900 mb-1">Karena urutan jabatan berpengaruh (ketua ≠ wakil), gunakan Permutasi P(7, 2):</p>
                <div className="py-2 bg-slate-50 rounded-lg px-3 overflow-x-auto text-center">
                  <BlockMath math="P(7, 2) = \frac{7!}{(7-2)!} = \frac{7!}{5!} = 7 \times 6 = 42" />
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center justify-between">
                <span className="font-semibold">Banyak Susunan:</span>
                <span className="font-mono font-bold text-sm">42 Cara</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
        <div className="text-xs font-bold text-emerald-700 uppercase tracking-wider mb-1">Contoh Soal 2</div>
        <h4 className="text-sm sm:text-base font-bold text-slate-900 mb-2">
          Menghitung Peluang Gabungan Kejadian
        </h4>
        <p className="text-xs text-slate-600 mb-4">
          Diberikan peluang P(A) = 0.5, P(B) = 0.3, dan P(A ∩ B) = 0.1. Tentukan peluang terjadinya kejadian A atau B.
        </p>

        <button
          onClick={() => setExpanded2(!expanded2)}
          className="w-full flex items-center justify-between p-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors btn-press"
        >
          <span>{expanded2 ? 'Sembunyikan Pembahasan' : 'Lihat Pembahasan Lengkap'}</span>
          {expanded2 ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        <AnimatePresence>
          {expanded2 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mt-4 pt-4 border-t border-slate-100 space-y-3 text-xs text-slate-600"
            >
              <div>
                <p className="font-semibold text-slate-900 mb-1">Gunakan aturan penjumlahan peluang umum:</p>
                <div className="py-2 bg-slate-50 rounded-lg px-3 overflow-x-auto text-center">
                  <BlockMath math="P(A \cup B) = P(A) + P(B) - P(A \cap B) = 0.5 + 0.3 - 0.1 = 0.7" />
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center justify-between">
                <span className="font-semibold">Nilai Peluang Gabungan:</span>
                <span className="font-mono font-bold text-sm">P(A ∪ B) = 0.7</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>,

    null,
  ];

  return sections[step] || null;
}

// ===================== PRACTICE SECTION =====================
function PracticeSection({ topicId }) {
  const questions = PRACTICE_DATA[topicId] || [];
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = questions[current];

  const handleAnswer = (idx) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    if (idx === q.correct) {
      playSuccess();
      setScore(s => s + 1);
      addXP(50);
    } else {
      playError();
    }
  };

  const handleNext = () => {
    if (current < questions.length - 1) {
      setCurrent(c => c + 1);
      setSelected(null);
      setAnswered(false);
    } else {
      setDone(true);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setDone(false);
  };

  if (!q) return null;

  if (done) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center max-w-md mx-auto shadow-xs">
        <div className="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center mx-auto mb-4">
          <Check size={24} strokeWidth={2.5} />
        </div>
        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
          Latihan Selesai
        </div>
        <h3 className="text-2xl font-bold text-slate-900 mb-2">
          Hasil Latihan Mandiri
        </h3>
        <p className="text-sm text-slate-500 mb-6">
          Skor: {score} dari {questions.length} benar ({pct}%)
        </p>

        <button
          onClick={handleRestart}
          className="rounded-xl px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors btn-press shadow-xs"
        >
          Ulangi Latihan
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
        <span>Soal {current + 1} dari {questions.length}</span>
        <span className="text-indigo-600">+{score * 50} XP Terkumpul</span>
      </div>

      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-indigo-600 transition-all duration-300"
          style={{ width: `${((current + 1) / questions.length) * 100}%` }}
        />
      </div>

      <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs">
        <h4 className="text-base font-semibold text-slate-900 mb-5 leading-snug">
          {q.question}
        </h4>

        <div className="space-y-2.5">
          {q.options.map((opt, i) => {
            let itemStyle = 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800';

            if (answered) {
              if (i === q.correct) {
                itemStyle = 'bg-emerald-600 border-emerald-600 text-white font-semibold';
              } else if (i === selected) {
                itemStyle = 'bg-rose-50 border-rose-300 text-rose-700';
              } else {
                itemStyle = 'bg-slate-50 border-slate-100 text-slate-400 opacity-50';
              }
            }

            return (
              <button
                key={i}
                onClick={() => handleAnswer(i)}
                disabled={answered}
                className={`w-full flex items-center justify-between p-3.5 rounded-xl border text-xs sm:text-sm text-left transition-all ${itemStyle} btn-press`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center ${
                    answered && i === q.correct ? 'bg-white/20 text-white' : 'bg-slate-200/80 text-slate-700'
                  }`}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span>{opt}</span>
                </div>
                {answered && i === q.correct && (
                  <Check size={16} strokeWidth={2.5} className="text-white" />
                )}
              </button>
            );
          })}
        </div>

        {answered && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-4 p-4 rounded-xl text-xs flex items-start gap-3 border ${
              selected === q.correct
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-rose-50 border-rose-200 text-rose-800'
            }`}
          >
            <div className="font-bold">
              {selected === q.correct ? 'Tepat (+50 XP):' : 'Penjelasan:'}
            </div>
            <div>{q.explanation}</div>
          </motion.div>
        )}

        {answered && (
          <div className="mt-5 pt-4 border-t border-slate-100 flex justify-end">
            <button
              onClick={handleNext}
              className="rounded-xl px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-2 btn-press transition-colors shadow-xs"
            >
              <span>{current < questions.length - 1 ? 'Soal Berikutnya' : 'Selesai Latihan'}</span>
              <ArrowRight size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ===================== MAIN LEARN PAGE =====================
const STEP_LABELS = [
  { num: '01', title: 'Pengenalan' },
  { num: '02', title: 'Rumus Penting' },
  { num: '03', title: 'Contoh Soal' },
  { num: '04', title: 'Latihan' },
];

export default function Learn() {
  const { topicId } = useParams();
  const topic = TOPICS.find(t => t.id === topicId);
  const [step, setStep] = useState(0);

  if (!topic) {
    return (
      <div className="text-center py-20">
        <p className="text-sm text-slate-500 mb-4">Materi tidak ditemukan.</p>
        <Link to="/" className="text-xs font-bold text-indigo-600 underline">Kembali ke Beranda</Link>
      </div>
    );
  }

  const handleNext = () => {
    if (step < 3) {
      completeLesson(`${topicId}_step_${step}`);
      addXP(20);
      setStep(s => s + 1);
    }
  };

  const handlePrev = () => {
    if (step > 0) setStep(s => s - 1);
  };

  const renderContent = () => {
    if (topicId === 'statistika') {
      if (step === 3) return <PracticeSection topicId={topicId} />;
      return <StatistikaContent step={step} />;
    }
    if (topicId === 'transformasi') {
      if (step === 3) return <PracticeSection topicId={topicId} />;
      return <TransformasiContent step={step} />;
    }
    if (topicId === 'pencacahan') {
      if (step === 3) return <PracticeSection topicId={topicId} />;
      return <PencacahanContent step={step} />;
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <Link
          to="/"
          className="flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ChevronLeft size={16} />
          <span>Kembali</span>
        </Link>
        <Link
          to={`/quiz/${topicId}`}
          className="rounded-full px-3 py-1 bg-indigo-50 hover:bg-indigo-100 text-xs font-bold text-indigo-700 transition-colors"
        >
          Kuis Materi Ini →
        </Link>
      </div>

      {/* Module Title */}
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
          {topic.category}
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
          {topic.title}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">{topic.desc}</p>
      </div>

      {/* Step Stepper Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {STEP_LABELS.map((item, i) => {
          const isActive = i === step;
          const isDone = i < step;

          return (
            <button
              key={i}
              onClick={() => i <= step && setStep(i)}
              className={`p-3 rounded-xl border text-left transition-all btn-press ${
                isActive
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                  : isDone
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                  : 'bg-slate-50 text-slate-400 border-slate-200 cursor-not-allowed opacity-60'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-bold mb-0.5">
                <span>{item.num}</span>
                {isDone && <Check size={14} strokeWidth={2.5} />}
              </div>
              <div className="text-xs font-semibold truncate">{item.title}</div>
            </button>
          );
        })}
      </div>

      {/* Main Content Area */}
      <div>
        {renderContent()}
      </div>

      {/* Bottom Nav Buttons (only when not in practice step) */}
      {step < 3 && (
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <button
            onClick={handlePrev}
            disabled={step === 0}
            className={`flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold border border-slate-200 text-slate-600 transition-colors ${
              step === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-slate-50'
            }`}
          >
            <ArrowLeft size={14} />
            <span>Sebelumnya</span>
          </button>

          <button
            onClick={handleNext}
            className="flex items-center gap-1.5 rounded-xl px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors shadow-xs btn-press"
          >
            <span>{step < 2 ? 'Lanjut' : 'Mulai Latihan'}</span>
            <ArrowRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
