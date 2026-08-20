export const REGIONS = ["us-east", "eu-west", "ap-south"];

export const SERVER_NAMES = [
  "edge-01",
  "edge-02",
  "edge-03",
  "api-01",
  "api-02",
  "db-primary",
  "db-replica",
  "cache-01",
];

export const METRICS = [
  { key: "cpu", label: "CPU", unit: "%" },
  { key: "mem", label: "Memory", unit: "%" },
  { key: "net", label: "Network", unit: "MB/s" },
  { key: "req", label: "Requests", unit: "req/s" },
];

const LOG_TEMPLATES = [
  { level: "info", msg: "health check passed" },
  { level: "info", msg: "deployment completed" },
  { level: "warn", msg: "latency above baseline" },
  { level: "warn", msg: "connection pool near limit" },
  { level: "error", msg: "request timeout" },
  { level: "info", msg: "autoscale event: +1 instance" },
];

export function seedRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function genSeries(points, base, volatility, rand) {
  const out = [];
  let v = base;
  for (let i = 0; i < points; i++) {
    v += (rand() - 0.5) * volatility;
    v = Math.max(2, Math.min(98, v));
    out.push(Math.round(v * 10) / 10);
  }
  return out;
}

export function statusFromCpu(cpu) {
  if (cpu > 85) return "crit";
  if (cpu > 65) return "warn";
  return "ok";
}

export function buildServers(points = 24) {
  return SERVER_NAMES.map((name, i) => {
    const rand = seedRandom(i * 137 + 7);
    const cpuBase = 20 + rand() * 40;
    const memBase = 30 + rand() * 40;
    const cpu = genSeries(points, cpuBase, 14, rand);
    const mem = genSeries(points, memBase, 6, rand);
    const net = genSeries(points, 15 + rand() * 30, 18, rand);
    const req = genSeries(points, 40 + rand() * 50, 22, rand);
    return {
      id: name,
      name,
      region: REGIONS[i % REGIONS.length],
      status: statusFromCpu(cpu[cpu.length - 1]),
      cpu,
      mem,
      net,
      req,
    };
  });
}

export function tickServer(server) {
  const r = seedRandom((Date.now() + server.name.length) % 100000);
  const next = (arr, vol) => {
    const last = arr[arr.length - 1];
    const v = Math.max(2, Math.min(98, last + (r() - 0.5) * vol));
    return [...arr.slice(1), Math.round(v * 10) / 10];
  };
  const cpu = next(server.cpu, 14);
  const mem = next(server.mem, 6);
  const net = next(server.net, 18);
  const req = next(server.req, 22);
  return {
    ...server,
    cpu,
    mem,
    net,
    req,
    status: statusFromCpu(cpu[cpu.length - 1]),
  };
}

export function makeLogEntry(id) {
  const server = SERVER_NAMES[Math.floor(Math.random() * SERVER_NAMES.length)];
  const t = LOG_TEMPLATES[Math.floor(Math.random() * LOG_TEMPLATES.length)];
  return { id, time: new Date(), server, level: t.level, msg: t.msg };
}
