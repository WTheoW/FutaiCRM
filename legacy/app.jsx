import React, { useState as state, useEffect } from "react";
import { createRoot } from "react-dom/client";
import Papa from "papaparse";
import {
  LayoutDashboard,
  Users,
  Globe2,
  Target,
  BriefcaseBusiness,
  Package,
  FileText,
  ShoppingCart,
  Wallet,
  Mail,
  ChartNoAxesCombined,
  Settings,
  CalendarCheck,
  PanelLeft,
  Search,
  Bell,
  ChevronDown,
  ChevronRight,
  Plus,
  X,
  ArrowUpRight,
  ArrowDownRight,
  Clock3,
  CalendarDays,
  Check,
  Download,
  Upload,
  Trash2,
  Pencil,
  Phone,
  MessagesSquare,
  Activity,
  ContactRound,
  ClipboardList,
  TrendingUp,
  Ellipsis,
  Printer,
  Send,
  Menu,
  Handshake,
  UserRoundPlus,
  History,
  Layers3,
} from "lucide-react";
import "./style.css";
const $ = (s) =>
    "$" + Number(s).toLocaleString("en-US", { maximumFractionDigits: 2 }),
  id = () => crypto.randomUUID(),
  sum = (a, k = "amount") => a.reduce((n, r) => n + Number(r[k] || 0), 0);
function date(n = 0, d = new Date()) {
  d.setDate(d.getDate() + n);
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()]
    .map((v) => ("0" + v).slice(-2))
    .join("-")
    .replace(/^/, "20");
}
const today = date(),
  countries = {
    美国: "us",
    德国: "de",
    英国: "gb",
    澳大利亚: "au",
    加拿大: "ca",
    日本: "jp",
    法国: "fr",
    意大利: "it",
    巴西: "br",
    印度: "in",
    阿联酋: "ae",
    西班牙: "es",
  },
  stages = ["初步接洽", "需求确认", "方案报价", "商务谈判", "赢单", "输单"],
  sources = ["阿里国际站", "官网询盘", "展会", "客户推荐", "社交媒体", "其他"],
  levels = ["A级", "B级", "C级"],
  ways = ["邮件", "电话", "WhatsApp", "会议", "拜访", "其他"],
  owners = ["陈明", "林晓", "王伟"];
const nav = {
  home: ["工作台", LayoutDashboard],
  tasks: ["待办事项", CalendarCheck, "待办"],
  mail: ["邮件中心", Mail, "邮件草稿"],
  leads: ["销售线索", Target, "线索"],
  customers: ["客户管理", Users, "客户"],
  pool: ["客户公海", Globe2, "公海客户"],
  contacts: ["联系人", ContactRound, "联系人"],
  deals: ["商机管理", BriefcaseBusiness, "商机"],
  logs: ["跟进记录", History, "跟进"],
  products: ["产品管理", Package, "产品"],
  quotes: ["报价管理", FileText, "报价"],
  orders: ["订单管理", ShoppingCart, "订单"],
  payments: ["回款管理", Wallet, "回款"],
  stats: ["数据分析", ChartNoAxesCombined],
  settings: ["系统设置", Settings],
};
const base = {
  name: "公司名称",
  country: "国家/地区",
  person: "联系人",
  email: "电子邮箱",
  phone: "电话",
  source: sources,
  level: levels,
  owner: owners,
};
const trade = {
  name: "业务名称",
  cid: "关联客户",
  pid: "产品",
  qty: "数量",
  price: "单价 (USD)",
  amount: "金额 (USD)",
};
const fields = {
  customers: base,
  pool: base,
  leads: { ...base, status: ["待联系", "沟通中", "无意向"] },
  contacts: {
    person: "联系人",
    cid: "关联客户",
    email: "电子邮箱",
    phone: "电话",
    role: "职位",
  },
  tasks: {
    name: "任务名称",
    cid: "关联客户",
    date: "到期日期",
    time: "时间",
    type: ["跟进", "报价", "会议", "回款", "其他"],
    owner: owners,
  },
  mail: { name: "邮件主题", cid: "关联客户", email: "收件邮箱", body: "正文" },
  logs: {
    cid: "关联客户",
    type: ways,
    body: "跟进内容",
    date: "跟进日期",
    next: "下次跟进",
    owner: owners,
  },
  deals: {
    name: "商机名称",
    cid: "关联客户",
    amount: "预计金额 (USD)",
    stage: stages,
    end: "预计成交",
    owner: owners,
  },
  products: {
    name: "产品名称",
    sku: "产品编号",
    price: "单价 (USD)",
    unit: "单位",
  },
  quotes: {
    ...trade,
    end: "有效期至",
    status: ["草稿", "已发送", "已接受", "已拒绝"],
  },
  orders: {
    ...trade,
    date: "下单日期",
    status: ["待生产", "生产中", "待发货", "已发货", "已完成", "已取消"],
  },
  payments: {
    oid: "关联订单",
    amount: "回款金额 (USD)",
    date: "回款日期",
    type: ["T/T", "L/C", "PayPal", "其他"],
  },
};
const names = {
  source: "来源",
  level: "等级",
  owner: "负责人",
  status: "状态",
  stage: "商机阶段",
  type: "类型",
  note: "备注",
  created: "创建日期",
  balance: "待收金额",
  done: "完成状态",
  recent: "最近跟进",
};
function seed() {
  const d = Object.fromEntries(Object.keys(fields).map((k) => [k, []]));
  d.profile = { name: "陈明", company: "福泰国际贸易有限公司", goal: 600000 };
  d.demo = true;
  const companies = [
    "Atlas Trading Inc.",
    "Bergmann GmbH",
    "Horizon Supply Ltd.",
    "Pacific Imports",
    "Maple Industries",
    "Sakura Co., Ltd.",
    "Maison Laurent",
    "Milano Group",
    "Nova Brasil",
    "Sunrise Trading",
    "Al Noor LLC",
    "Sol Iberia",
  ];
  const people = [
    "James Wilson",
    "Lukas Weber",
    "Oliver Smith",
    "Emily Davis",
    "Daniel Lee",
    "Hiro Tanaka",
    "Emma Blanc",
    "Marco Rossi",
    "Lucas Silva",
    "Amit Kumar",
    "Omar Ali",
    "Carlos Ruiz",
  ];
  for (let i = 0; i < 112; i++) {
    let j = i % 12,
      k = i < 92 ? "customers" : i < 100 ? "pool" : "leads",
      n = i < 12 ? "" : " " + (Math.floor(i / 12) + 1);
    let r = {
      id: id(),
      name: companies[j] + n,
      person: people[j],
      country: Object.keys(countries)[j],
      source: sources[i % 5],
      owner: k === "pool" ? "" : owners[i % 3],
      level: levels[[0, 1, 0, 2, 1][i % 5]],
      email: "sales" + i + "@example.com",
      phone: "+1 202 555 01" + String(i % 100).padStart(2, "0"),
      created: date(-Math.floor(i * 0.78 + Math.sin(i * 0.44) * 1.7 + 1.1)),
      status: "待联系",
    };
    d[k].push(r);
    if (k === "customers")
      d.contacts.push({ ...r, id: id(), cid: r.id, role: "采购经理" });
  }
  const cid = (i) => d.customers[i % 92].id;
  d.products = [
    "不锈钢保温杯",
    "双层玻璃杯",
    "户外运动水壶",
    "陶瓷马克杯",
    "真空保温壶",
  ].map((name, i) => ({
    id: id(),
    name,
    price: [8, 6, 5, 4, 12][i],
    unit: "件",
    sku: "FT-00" + (i + 1),
    created: today,
  }));
  for (let i = 0; i < 85; i++) {
    let p = d.products[i % 5],
      r = {
        id: id(),
        cid: cid(i),
        name: p.name + "采购项目",
        stage: stages[i < 32 ? 0 : i < 54 ? 1 : i < 69 ? 2 : i < 79 ? 3 : 4],
        owner: owners[i % 3],
        amount: (((i * 7) % 19) + 5) * 1000,
        created: date(-Math.floor(i * 0.83 + Math.cos(i * 0.55) * 1.35)),
        end: date(i + 2),
      };
    d.deals.push(r);
    if (i < 10)
      d.quotes.push({
        ...r,
        id: id(),
        pid: p.id,
        price: p.price,
        qty: 2000,
        amount: p.price * 2000,
        status: "已发送",
      });
  }
  for (let i = 0; i < 96; i++) {
    if (i % 7 === 4 && i > 29) continue;
    let p = d.products[i % 5],
      qty = [3200, 1800, 4500, 2400, 1200, 3000, 2100, 1600, 5800, 2000, 3600][
        i % 11
      ],
      dt = date(-i);
    if (i < 30) {
      let values = [
          64000, 48000, 55000, 39000, 42000, 58000, 36000, 32000, 45000, 30000,
          21000, 35000, 27000, 16000,
        ],
        group = Math.ceil(((30 - i) * 14) / 30) - 1;
      qty = Math.round(
        values[group] / (group === 13 || group === 6 ? 3 : 2) / p.price,
      );
    }
    let amount = p.price * qty;
    let r = {
      id: id(),
      name: "FT-" + dt.replaceAll("-", "") + " · " + p.name,
      cid: cid(i),
      pid: p.id,
      price: p.price,
      qty,
      amount,
      date: dt,
      created: dt,
      status:
        i < 3 ? "待生产" : i < 9 ? "生产中" : i < 15 ? "已发货" : "已完成",
    };
    d.orders.push(r);
    if (i > 1)
      d.payments.push({
        id: id(),
        oid: r.id,
        cid: r.cid,
        amount: i < 10 ? amount * 0.6 : amount,
        date: date(2 - i),
        type: "T/T",
        created: dt,
      });
  }
  d.logs = [
    "确认样品规格及寄送地址",
    "已发送最新产品报价单",
    "沟通首批订单交付周期",
    "跟进样品测试反馈",
    "确认尾款支付时间",
    "预约线上产品会议",
  ].map((body, i) => ({
    body,
    cid: cid(i),
    id: id(),
    type: ways[i % 4],
    date: date(-Math.floor(i / 2)),
    created: today,
    owner: owners[i % 3],
  }));
  d.tasks = [
    "跟进 Atlas 样品反馈",
    "发送 Bergmann 报价单",
    "Horizon 视频会议",
    "确认 Pacific 订单回款",
    "回访 Maple 采购需求",
    "整理 Sakura 采购清单",
    "确认法国客户交期",
    "发送产品目录",
  ].map((name, i) => ({
    name,
    id: id(),
    cid: cid(i),
    type: ["跟进", "报价", "会议", "回款"][i % 4],
    date: date(i < 5 ? 0 : i === 5 ? -1 : i - 5),
    time: ["09:30", "10:30", "14:00", "16:00", "17:30"][i % 5],
    owner: owners[0],
    created: today,
  }));
  return d;
}
const label = (k, f) => names[f] || fields[k]?.[f] || f;
function download(file, str) {
  let a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([str]));
  a.download = file;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 500);
}
function Select({ value, onChange, list }) {
  return (
    <label className="select">
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {list.map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select>
      <ChevronDown size={14} />
    </label>
  );
}
function Line({
  values,
  color = "#316bff",
  mini = false,
  dash = false,
  limit,
  uid,
}) {
  let w = mini ? 100 : 650,
    h = mini ? 36 : 198,
    max = limit || Math.max(...values, 1),
    pts = values.map((v, i) => [
      (i * w) / (values.length - 1),
      h - (v * h) / max,
    ]);
  let path =
    "M" +
    pts[0] +
    pts
      .slice(1)
      .map(([x, y], i) => {
        let [a, b] = pts[i],
          m = (x - a) * 0.44;
        return (
          " C" + (a + m) + "," + b + " " + (x - m) + "," + y + " " + x + "," + y
        );
      })
      .join("");
  return (
    <svg
      className={mini ? "mini" : "curve"}
      viewBox={"0 0 " + w + " " + h}
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={uid} x2="0" y2="1">
          <stop stopColor={color} stopOpacity=".21" />
          <stop offset="100%" stopColor={color} stopOpacity=".005" />
        </linearGradient>
      </defs>
      {!dash && (
        <path
          fill={"url(#" + uid + ")"}
          d={path + " L" + w + " " + h + " L0 " + h + " Z"}
        />
      )}
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeDasharray={dash ? "5 5" : ""}
        strokeWidth={mini ? 1.9 : 2.6}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
function App({ initial, ver }) {
  const [board, Board] = state(false);
  const [d, set] = state(initial),
    [v, version] = state(ver),
    [page, P] = state("home"),
    [fold, F] = state(innerWidth < 950),
    [modal, M] = state(null),
    [menu, U] = state(false),
    [query, Q] = state(""),
    [filter, B] = state("全部"),
    [range, R] = state("近30天"),
    [metric, A] = state("订单金额"),
    [tab, T] = state("今日"),
    [notice, N] = state(""),
    [hover, H] = state(null),
    [offset, O] = state(0),
    [busy, S] = state(false);
  owners[0] = d.profile.name;
  const toast = (s) => {
    N(s);
    clearTimeout(window.to);
    window.to = setTimeout(() => N(""), 3200);
  };
  const go = (k, f = "全部") => {
    P(k);
    M(null);
    Q("");
    B(f);
    O(0);
    U(false);
    if (innerWidth < 950) F(true);
    window.scrollTo(0, 0);
  };
  async function save(data, msg = "保存成功") {
    if (busy) return;
    S(true);
    try {
      let res = await fetch("/api", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ version: v, data }),
      });
      if (!res.ok)
        throw Error(
          res.status === 409
            ? "数据已更新，请刷新后重试"
            : "保存失败，请检查本地服务",
        );
      set(data);
      version(v + 1);
      M(null);
      toast(msg);
      O(0);
    } catch (e) {
      toast(e.message);
    } finally {
      S(false);
    }
  }
  useEffect(() => {
    const fn = (e) => {
      if (e.key === "Escape") {
        M(null);
        U(false);
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        search();
      }
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);
  const search = () => M({ mode: "search", q: "" });
  const find = (k, x) => d[k].find((r) => r.id === x),
    client = (x) => find("customers", x) || find("pool", x);
  const balance = (r) =>
    Math.round(
      (r.amount - sum(d.payments.filter((p) => p.oid === r.id))) * 100,
    ) / 100;
  const view = (k, r) => M({ mode: "view", k, r });
  function edit(k, r = {}) {
    let obj = { created: today };
    for (let [key, val] of Object.entries(fields[k]))
      obj[key] = Array.isArray(val)
        ? val[0]
        : { date: today, end: date(30), time: "10:00", qty: 1, unit: "件" }[
            key
          ] || "";
    M({ mode: "edit", k, r: { ...obj, ...r } });
    U(false);
  }
  function format(k, r, f) {
    if (f === "cid") return client(r.cid)?.name || "";
    if (f === "pid") return find("products", r.pid)?.name || "";
    if (f === "oid") return find("orders", r.oid)?.name || "";
    if (f === "balance") return $(balance(r));
    if (f === "done")
      return r.done ? "已完成" : r.date < today ? "已逾期" : "待完成";
    if (["amount", "price"].includes(f)) return $(r[f]);
    return r[f] || "";
  }
  const active = d.tasks
      .filter((r) => !r.done)
      .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)),
    todo = active.filter((r) => r.date === today),
    late = active.filter((r) => r.date < today);
  const toggle = (r) =>
    save(
      {
        ...d,
        tasks: d.tasks.map((t) =>
          t.id === r.id ? { ...t, done: !t.done } : t,
        ),
      },
      r.done ? "已恢复待办" : "已完成任务",
    );
  function check(r) {
    return (
      <button
        className={"check " + (r.done ? "checked" : "")}
        aria-label="切换完成状态"
        onClick={(e) => {
          e.stopPropagation();
          toggle(r);
        }}
      >
        {r.done && <Check size={13} />}
      </button>
    );
  }
  const period =
    range === "本月" ? new Date().getDate() : Number(range.match(/\d+/)[0]);
  const metrics = [
    ["订单金额", "orders", ShoppingCart, "#346aff"],
    ["回款金额", "payments", Wallet, "#10b596"],
    ["新增客户", "customers", UserRoundPlus, "#8657ec"],
    ["新增商机", "deals", BriefcaseBusiness, "#ff902b"],
  ];
  const calc = (k, a, b) => {
    let from = date(a),
      to = date(b),
      arr = d[k].filter((r) => {
        let t = r.date || r.created;
        return t >= from && t <= to && r.status !== "已取消";
      });
    return ["customers", "deals"].includes(k) ? arr.length : sum(arr);
  };
  function trend() {
    let k = metrics.find((x) => x[0] === metric)[1],
      count = Math.min(period, 14),
      series = (n) =>
        Array.from({ length: count }, (_, i) =>
          calc(
            k,
            1 - period * n + Math.floor((i * period) / count),
            -period * n + Math.floor(((i + 1) * period) / count),
          ),
        );
    let a = series(1),
      b = series(2),
      step = Math.ceil(Math.max(...a, ...b, 1) / 4000) * 1000,
      dt = (i) =>
        date(1 - period + Math.floor((i * period) / count))
          .slice(5)
          .replace("-", "/");
    if (count === 1) {
      a.unshift(0);
      b.unshift(0);
    }
    return (
      <section className="panel trend">
        <div className="head">
          <h3>销售趋势</h3>
          <Select value={metric} list={["订单金额", "回款金额"]} onChange={A} />
        </div>
        <div className="legend">
          <i />
          本期
          <i />
          上期 <small>单位 USD</small>
        </div>
        <div className="plot">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="gridline" style={{ top: i * 25 + "%" }}>
              <span>{((4 - i) * step).toLocaleString()}</span>
            </div>
          ))}
          <Line values={b} dash color="#abbddc" limit={step * 4} uid="prev" />
          <Line values={a} limit={step * 4} uid="now" />
          {a.map((x, i) => (
            <div
              key={i}
              className="point"
              onMouseEnter={() => H(i)}
              onMouseLeave={() => H(null)}
              style={{
                left: (i * 100) / (a.length - 1) + "%",
                width: 100 / a.length + "%",
              }}
            >
              {((i % 2 === 0 && i !== a.length - 2) || i === a.length - 1) && (
                <span>{dt(i)}</span>
              )}
              {hover === i && (
                <>
                  <b style={{ top: 100 - (x * 25) / step + "%" }} />
                  <em
                    style={
                      i > a.length / 2 ? { right: "55%" } : { left: "55%" }
                    }
                  >
                    {dt(i)} 至{" "}
                    {date(
                      -period + Math.floor(((i + 1) * period) / count),
                    ).slice(5)}
                    <br />
                    本期　{$(x)}
                    <br />
                    上期　{$(b[i])}
                  </em>
                </>
              )}
            </div>
          ))}
        </div>
      </section>
    );
  }
  const more = (k) => (
    <button className="link" onClick={() => go(k)}>
      查看全部 <ChevronRight size={14} />
    </button>
  );
  function dashboard() {
    let list =
      tab === "今日"
        ? todo
        : tab === "逾期"
          ? late
          : active.filter((r) => r.date > today);
    let counts = stages
      .slice(0, 5)
      .map((s) => d.deals.filter((r) => r.stage === s).length);
    return (
      <>
        <div className="metrics">
          {metrics.map(([title, k, I, c], i) => {
            let x = calc(k, 1 - period, 0),
              y = calc(k, 1 - period * 2, -period),
              up = x >= y,
              Arrow = up ? ArrowUpRight : ArrowDownRight;
            return (
              <section className="metric panel" key={k} onClick={() => go(k)}>
                <div>
                  <i style={{ background: c + "17", color: c }}>
                    <I size={19} />
                  </i>
                  {title}
                </div>
                <strong>{i < 2 ? $(x) : x}</strong>
                <small>
                  较上期{" "}
                  <b style={{ color: up ? "#0aaa81" : "#ee6262" }}>
                    <Arrow size={14} />
                    {y
                      ? ((Math.abs(x - y) * 100) / y).toFixed(1) + "%"
                      : x
                        ? "新增"
                        : "—"}
                  </b>
                </small>
                <Line
                  values={Array.from({ length: 15 }, (_, j) =>
                    calc(
                      k,
                      Math.floor(((j - 15) * period) / 15) + 1,
                      Math.ceil(((j - 14) * period) / 15),
                    ),
                  )}
                  mini
                  color={c}
                  uid={k}
                />
              </section>
            );
          })}
        </div>
        <div className="dash">
          {trend()}
          <section className="panel tasks">
            <div className="head">
              <h3>待办事项</h3>
              {more("tasks")}
            </div>
            <div className="tabs">
              {["今日", "逾期", "未来"].map((s, i) => (
                <button
                  key={s}
                  className={s === tab ? "sel" : ""}
                  onClick={() => T(s)}
                >
                  {s}{" "}
                  <b>
                    {
                      [
                        todo.length,
                        late.length,
                        active.length - todo.length - late.length,
                      ][i]
                    }
                  </b>
                </button>
              ))}
              <button
                className="add"
                title="新建待办"
                onClick={() => edit("tasks")}
              >
                <Plus size={17} />
              </button>
            </div>
            <div className="scroll">
              {list.map((r) => (
                <div
                  key={r.id}
                  className="task"
                  onClick={() => view("tasks", r)}
                >
                  {check(r)}
                  <span className="cut">{r.name}</span>
                  <Tag s={r.type} />
                  <small>{tab === "今日" ? r.time : r.date.slice(5)}</small>
                </div>
              ))}
              {!list.length && <Empty />}
            </div>
          </section>
          <section className="panel recent">
            <div className="head">
              <h3>最近跟进</h3>
              {more("logs")}
            </div>
            <div className="overflow">
              <table>
                <thead>
                  <tr>
                    {["客户名称", "跟进方式", "跟进内容", "跟进时间"].map(
                      (s) => (
                        <th key={s}>{s}</th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  {[...d.logs]
                    .sort((a, b) => b.date.localeCompare(a.date))
                    .slice(0, 6)
                    .map((r) => {
                      let c = client(r.cid);
                      return (
                        <tr
                          key={r.id}
                          onClick={() =>
                            view(find("pool", r.cid) ? "pool" : "customers", c)
                          }
                        >
                          <td>
                            <Flag r={c} />
                            {c?.name}
                          </td>
                          <td>
                            <Tag s={r.type} />
                          </td>
                          <td>{r.body}</td>
                          <td>
                            {r.date === today
                              ? "今天"
                              : r.date === date(-1)
                                ? "昨天"
                                : r.date.slice(5)}
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
              {!d.logs.length && <Empty />}
            </div>
          </section>
          <section className="panel funnel">
            <div className="head">
              <h3>商机漏斗</h3>
              {more("deals")}
            </div>
            {counts.map((n, i) => (
              <div key={i} onClick={() => go("deals", stages[i])}>
                <span>{stages[i]}</span>
                <aside>
                  <i
                    style={{
                      width:
                        (n
                          ? Math.max(10, (n * 100) / Math.max(...counts, 1))
                          : 0) + "%",
                      background: [
                        "#356aff",
                        "#568afa",
                        "#72a7ff",
                        "#69c9df",
                        "#2bc5ab",
                      ][i],
                    }}
                  />
                </aside>
                <b>{n}</b>
              </div>
            ))}
          </section>
        </div>
        {page === "stats" && (
          <section className="panel summary">
            <h3>
              本月订单目标达成率　
              {(
                (calc("orders", 1 - new Date().getDate(), 0) * 100) /
                d.profile.goal
              ).toFixed(1)}
              %
            </h3>
            <progress
              max={d.profile.goal}
              value={calc("orders", 1 - new Date().getDate(), 0)}
            />
            <h3>负责人业绩（{range}）</h3>
            <div className="overflow">
              <table>
                <thead>
                  <tr>
                    {[
                      "客户负责人",
                      "新增客户",
                      "订单金额",
                      "回款金额",
                      "跟进次数",
                    ].map((f) => (
                      <th key={f}>{f}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ...new Set([
                      ...owners,
                      ...d.customers.map((r) => r.owner),
                      ...d.logs.map((r) => r.owner),
                      "公海",
                    ]),
                  ].map((s) => {
                    let during = (r) =>
                        (r.date || r.created) >= date(1 - period) &&
                        (r.date || r.created) <= today,
                      by = (r) =>
                        during(r) && (client(r.cid)?.owner || "公海") === s;
                    return (
                      <tr key={s}>
                        <td>{s}</td>
                        <td>
                          {
                            d.customers.filter(
                              (r) => during(r) && r.owner === s,
                            ).length
                          }
                        </td>
                        <td>
                          {$(
                            sum(
                              d.orders.filter(
                                (r) => by(r) && r.status !== "已取消",
                              ),
                            ),
                          )}
                        </td>
                        <td>{$(sum(d.payments.filter(by)))}</td>
                        <td>
                          {
                            d.logs.filter((r) => during(r) && r.owner === s)
                              .length
                          }
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <h3>客户来源分布</h3>
            {sources.map((s) => (
              <p key={s}>
                {s}　{d.customers.filter((r) => r.source === s).length} 家
              </p>
            ))}
          </section>
        )}
      </>
    );
  }
  function matches(k, r, q) {
    return [...Object.keys(fields[k]), "note"].some((f) =>
      String(format(k, r, f))
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
    );
  }
  function kanban(rows) {
    return (
      <div className="board">
        {stages.map((s) => {
          let list = rows.filter((r) => r.stage === s);
          return (
            <div key={s}>
              <h4>
                {s}　{list.length}
              </h4>
              <p>{$(sum(list))}</p>
              {list.map((r) => (
                <article key={r.id}>
                  <button className="cut" onClick={() => view("deals", r)}>
                    {r.name}
                  </button>
                  <p>{client(r.cid)?.name}</p>
                  <b>{$(r.amount)}</b>
                  <p>
                    {r.owner}　{r.end}
                  </p>
                  <Select
                    value={s}
                    list={stages}
                    onChange={(stage) => commit("deals", { ...r, stage })}
                  />
                </article>
              ))}
            </div>
          );
        })}
      </div>
    );
  }
  function table(k) {
    let cols = Object.keys(fields[k]).filter(
      (f) => !["phone", "pid", "qty", "price"].includes(f),
    );
    if (k === "products") cols.push("price");
    if (k === "tasks") cols.push("done");
    if (k === "orders") cols.push("balance");
    if (k === "payments") cols.unshift("cid");
    if (k === "pool") cols.pop();
    let field =
        k === "tasks"
          ? "done"
          : ["stage", "status", "level", "type"].find((f) => cols.includes(f)),
      opts =
        field === "done"
          ? ["待完成", "已逾期", "已完成"]
          : fields[k][field] || [];
    let rows = d[k].filter(
      (r) =>
        matches(k, r, query) &&
        (filter === "全部" || format(k, r, field) === filter),
    );
    function csv() {
      let keys = [...new Set([...Object.keys(fields[k]), ...cols, "note"])];
      download(
        nav[k][0] + ".csv",
        "\ufeff" +
          Papa.unparse(
            [
              keys.map((f) => label(k, f)),
              ...rows.map((r) => keys.map((f) => format(k, r, f))),
            ],
            { escapeFormulae: true },
          ),
      );
    }
    return (
      <section className="panel list">
        <div className="tools">
          <input
            placeholder="搜索记录"
            value={query}
            onChange={(e) => {
              Q(e.target.value);
              O(0);
            }}
          />
          {field && (
            <Select
              value={filter}
              list={["全部", ...opts]}
              onChange={(x) => {
                B(x);
                O(0);
              }}
            />
          )}
          <span />
          {k === "deals" && (
            <button onClick={() => Board(!board)}>
              <Layers3 />
              {board ? "列表" : "看板"}
            </button>
          )}
          {k === "customers" && (
            <button onClick={() => M({ mode: "import" })}>
              <Upload />
              导入
            </button>
          )}
          <button onClick={csv}>
            <Download />
            导出
          </button>
        </div>
        {board && k === "deals" ? (
          kanban(rows)
        ) : (
          <>
            <div className="overflow">
              <table>
                <thead>
                  <tr>
                    {cols.map((f) => (
                      <th key={f}>{label(k, f)}</th>
                    ))}
                    <th>操作</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.slice(offset, offset + 15).map((r) => (
                    <tr key={r.id} onClick={() => view(k, r)}>
                      {cols.map((f, i) => (
                        <td key={f}>
                          {!i && k === "tasks" && check(r)}
                          {!i && r.country && <Flag r={r} />}
                          {[
                            "level",
                            "stage",
                            "status",
                            "done",
                            "type",
                          ].includes(f) ? (
                            <Tag s={format(k, r, f)} />
                          ) : (
                            format(k, r, f) || "—"
                          )}
                        </td>
                      ))}
                      <td>
                        <button
                          className="blue"
                          onClick={(e) => {
                            e.stopPropagation();
                            edit(k, r);
                          }}
                        >
                          编辑
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!rows.length && <Empty />}
            </div>
            <footer>
              共 {rows.length} 条　 第 {offset / 15 + 1} 页
              <button disabled={!offset} onClick={() => O(offset - 15)}>
                上一页
              </button>
              <button
                disabled={offset + 15 >= rows.length}
                onClick={() => O(offset + 15)}
              >
                下一页
              </button>
            </footer>
          </>
        )}
      </section>
    );
  }
  function commit(k, r) {
    let data = { ...d },
      fresh = !r.id;
    r = { ...r, id: r.id || id() };
    for (let f of ["amount", "price", "qty"]) if (f in r) r[f] = Number(r[f]);
    if (
      ["customers", "pool", "leads"].includes(k) &&
      [...d.customers, ...d.pool, ...d.leads].some(
        (x) =>
          x.id !== r.id &&
          (x.name.trim().toLowerCase() === r.name.trim().toLowerCase() ||
            (r.email && x.email?.toLowerCase() === r.email.toLowerCase())),
      )
    )
      return toast("公司或邮箱已存在，请先搜索查重");
    if (k === "payments") {
      let order = find("orders", r.oid);
      if (
        order.status === "已取消" ||
        Math.round(r.amount * 100) >
          Math.round(
            (balance(order) +
              (find(k, r.id)?.oid === r.oid
                ? Number(find(k, r.id).amount)
                : 0)) *
              100,
          )
      )
        return toast("订单已取消或超过待收金额");
      r.cid = order.cid;
    }
    if (
      k === "orders" &&
      !fresh &&
      d.payments.some((p) => p.oid === r.id) &&
      (r.status === "已取消" || r.cid !== find(k, r.id).cid || balance(r) < 0)
    )
      return toast("请先核对关联回款");
    if (fresh && k === "logs" && r.next)
      data.tasks = [
        {
          id: id(),
          name: "跟进 " + client(r.cid).name,
          cid: r.cid,
          date: r.next,
          time: "09:00",
          owner: r.owner,
          type: "跟进",
          created: today,
        },
        ...d.tasks,
      ];
    if (!fresh && ["customers", "pool"].includes(k)) {
      let old = find(k, r.id),
        primary = d.contacts.find(
          (x) => x.cid === r.id && x.person === old.person,
        );
      if (primary && r.person)
        data.contacts = d.contacts.map((x) =>
          x === primary
            ? { ...x, person: r.person, phone: r.phone, email: r.email }
            : x,
        );
      else if (r.person && !primary)
        data.contacts = [
          {
            id: id(),
            cid: r.id,
            person: r.person,
            email: r.email,
            phone: r.phone,
            created: today,
          },
          ...d.contacts,
        ];
    }
    if (k === "contacts" && !fresh) {
      let old = find(k, r.id);
      if (old.cid === r.cid)
        for (let key of ["customers", "pool"])
          data[key] = d[key].map((x) =>
            x.id === r.cid && x.person === old.person
              ? { ...x, person: r.person, phone: r.phone, email: r.email }
              : x,
          );
    }
    if (fresh && k === "customers" && r.person)
      data.contacts = [
        {
          id: id(),
          cid: r.id,
          person: r.person,
          email: r.email,
          phone: r.phone,
          created: today,
        },
        ...d.contacts,
      ];
    if (fresh && k === "orders" && r.origin) {
      for (let key of ["deals", "quotes"])
        data[key] = d[key].map((x) =>
          x.id === r.origin || x.id === r.dealId
            ? {
                ...x,
                ...(key === "deals" ? { stage: "赢单" } : { status: "已接受" }),
              }
            : x,
        );
    }
    data[k] = [r, ...d[k].filter((x) => x.id !== r.id)];
    save(data);
  }
  function move(k, r, target) {
    let a = { ...r, owner: target === "pool" ? "" : owners[0] };
    let data = {
      ...d,
      [target]: [a, ...d[target]],
      [k]: d[k].filter((x) => x.id !== r.id),
    };
    if (k === "leads") {
      a.created = today;
      if (a.person)
        data.contacts = [{ ...a, cid: a.id, id: id() }, ...d.contacts];
    }
    save(data, "已转入" + nav[target][0]);
  }
  function remove(k, r) {
    if (
      Object.keys(fields).some((key) =>
        d[key].some((x) =>
          [x.cid, x.pid, x.oid, x.origin, x.dealId].includes(r.id),
        ),
      )
    )
      return toast("存在关联记录，无法删除");
    if (confirm("确认删除这条记录？"))
      save({ ...d, [k]: d[k].filter((x) => x.id !== r.id) }, "已删除");
  }
  function form(k, r) {
    let trade = ["quotes", "orders"].includes(k);
    function update(f, value) {
      let a = { ...r, [f]: value };
      if (f === "pid" && value) a.price = find("products", value).price;
      if (f === "cid" && k === "mail") a.email = client(value)?.email || "";
      if (trade && a.pid) a.amount = +(a.price * a.qty).toFixed(2);
      M({ ...modal, r: a });
    }
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          commit(k, r);
        }}
      >
        <div className="form">
          {[...Object.keys(fields[k]), "note"]
            .filter(
              (f) =>
                !(k === "pool" && f === "owner") &&
                !(k === "logs" && r.id && f === "next" && !r.next),
            )
            .map((f, i) => {
              let val = fields[k][f],
                refs = {
                  cid:
                    r.cid && find("pool", r.cid)
                      ? [...d.customers, client(r.cid)]
                      : d.customers,
                  pid: d.products,
                  oid: d.orders.filter((o) => o.status !== "已取消"),
                },
                list = refs[f],
                big = ["note", "body"].includes(f),
                num = ["price", "qty", "amount"].includes(f),
                req =
                  !i ||
                  ["amount", "oid", "date", "body", "time"].includes(f) ||
                  (f === "cid" && k !== "tasks") ||
                  (f === "email" && k === "mail") ||
                  (num && (!trade || !!r.pid));
              let attrs = {
                required: req,
                value: r[f] ?? "",
                onChange: (e) => update(f, e.target.value),
              };
              return (
                <label key={f} className={big ? "wide" : ""}>
                  {label(k, f)}
                  {req ? " *" : ""}
                  {list || Array.isArray(val) ? (
                    <select {...attrs}>
                      <option value="">请选择</option>
                      {list
                        ? list.map((x) => (
                            <option key={x.id} value={x.id}>
                              {x.name}
                              {f === "oid" ? " · 待收 " + $(balance(x)) : ""}
                            </option>
                          ))
                        : val.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  ) : big ? (
                    <textarea {...attrs} rows={f === "body" ? 6 : 2} />
                  ) : (
                    <input
                      {...attrs}
                      pattern={
                        !num && ["name", "person", "country"].includes(f)
                          ? ".*\\S.*"
                          : undefined
                      }
                      readOnly={
                        (trade && !!r.pid && f === "amount") ||
                        (k === "logs" && !!r.id && f === "next")
                      }
                      type={
                        num
                          ? "number"
                          : ["date", "next", "end"].includes(f)
                            ? "date"
                            : ["email", "time"].includes(f)
                              ? f
                              : "text"
                      }
                      min={num ? 0.01 : undefined}
                      step=".01"
                    />
                  )}
                </label>
              );
            })}
        </div>
        {k === "logs" && !r.id && <p>填写下次跟进日期后将自动生成待办。</p>}
        <footer>
          <button type="button" onClick={() => M(null)}>
            取消
          </button>
          <button disabled={busy} className="primary">
            保存
          </button>
        </footer>
      </form>
    );
  }
  function detail(k, r) {
    let c = k === "customers" ? r : client(r.cid),
      cid = c?.id,
      existing = d.orders.find((x) => x.origin === r.id || x.dealId === r.id);
    return (
      <>
        <div className="actions">
          {k === "customers" && (
            <>
              {["logs", "tasks", "contacts", "deals", "quotes", "mail"].map(
                (key) => (
                  <button
                    key={key}
                    onClick={() =>
                      edit(key, {
                        cid,
                        ...(key === "mail" ? { email: r.email } : {}),
                      })
                    }
                  >
                    + {nav[key][2]}
                  </button>
                ),
              )}
              <button onClick={() => move(k, r, "pool")}>移入公海</button>
            </>
          )}
          {["pool", "leads"].includes(k) && (
            <button className="primary" onClick={() => move(k, r, "customers")}>
              {k === "pool" ? "领取客户" : "转为客户"}
            </button>
          )}
          {k === "tasks" && (
            <button onClick={() => toggle(r)}>
              {r.done ? "重新开启" : "完成任务"}
            </button>
          )}
          {k === "deals" && (
            <button
              onClick={() =>
                edit("quotes", {
                  cid,
                  name: r.name,
                  amount: r.amount,
                  dealId: r.id,
                })
              }
            >
              生成报价
            </button>
          )}
          {["deals", "quotes"].includes(k) && (
            <button
              onClick={() =>
                existing
                  ? view("orders", existing)
                  : edit("orders", {
                      name: r.name,
                      cid,
                      amount: r.amount,
                      origin: r.id,
                      dealId: r.dealId,
                      ...(r.pid
                        ? { pid: r.pid, qty: r.qty, price: r.price }
                        : {}),
                    })
              }
            >
              {existing ? "查看订单" : "转为订单"}
            </button>
          )}
          {k === "quotes" && (
            <button onClick={() => window.print()}>
              <Printer />
              打印报价
            </button>
          )}
          {k === "orders" && balance(r) > 0 && r.status !== "已取消" && (
            <button
              onClick={() =>
                edit("payments", { oid: r.id, amount: balance(r) })
              }
            >
              登记回款
            </button>
          )}
          {k === "mail" && (
            <a
              href={
                "mailto:" +
                encodeURIComponent(r.email) +
                "?subject=" +
                encodeURIComponent(r.name) +
                "&body=" +
                encodeURIComponent(r.body)
              }
            >
              打开本机邮箱发送
            </a>
          )}
        </div>
        <h3>
          {k === "quotes"
            ? d.profile.company + " · 报价单"
            : r.name || r.person || c?.name}
        </h3>
        <dl>
          {[
            ...Object.keys(fields[k]),
            ...(k === "orders" ? ["balance"] : []),
            "note",
            "created",
          ].map((f) => (
            <div key={f}>
              <dt>{label(k, f)}</dt>
              <dd>{format(k, r, f) || "—"}</dd>
            </div>
          ))}
        </dl>
        {["customers", "pool", "orders"].includes(k) &&
          (k === "orders"
            ? ["payments"]
            : [
                "logs",
                "tasks",
                "contacts",
                "deals",
                "quotes",
                "orders",
                "payments",
                "mail",
              ]
          ).map((key) => {
            let rows = d[key].filter((x) =>
              k === "orders" ? x.oid === r.id : x.cid === r.id,
            );
            return rows.length ? (
              <div className="related" key={key}>
                <h4>
                  {nav[key][0]} ({rows.length})
                </h4>
                {rows.map((x) => (
                  <button key={x.id} onClick={() => view(key, x)}>
                    {x.date || x.created}　{x.body || x.person || x.name}　
                    {x.amount ? $(x.amount) : ""}
                    <ChevronRight />
                  </button>
                ))}
              </div>
            ) : null;
          })}
        <footer>
          <button onClick={() => remove(k, r)}>
            <Trash2 />
            删除
          </button>
          <button className="primary" onClick={() => edit(k, r)}>
            <Pencil />
            编辑
          </button>
        </footer>
      </>
    );
  }
  function imports(file) {
    if (!file) return;
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: ({ data, errors }) => {
        if (errors.length || !data.length) return toast("请检查 CSV 格式");
        let seen = new Set(
            [...d.customers, ...d.leads, ...d.pool].flatMap((x) =>
              [x.name, x.email]
                .filter(Boolean)
                .map((s) => s.trim().toLowerCase()),
            ),
          ),
          rows = [];
        for (let item of data) {
          let r = { id: id(), created: today };
          for (let f of [...Object.keys(base), "note"])
            r[f] = (item[label("customers", f)] || "").trim();
          if (
            !r.name ||
            seen.has(r.name.toLowerCase()) ||
            (r.email && seen.has(r.email.toLowerCase()))
          )
            continue;
          seen.add(r.name.toLowerCase());
          if (r.email) seen.add(r.email.toLowerCase());
          rows.push({
            ...r,
            owner: r.owner || owners[0],
            level: r.level || "C级",
            source: r.source || "其他",
          });
        }
        if (!rows.length) return toast("没有可导入的新客户");
        if (
          confirm(
            "导入 " +
              rows.length +
              " 家客户，跳过重复或无名称的 " +
              (data.length - rows.length) +
              " 行？",
          )
        )
          save({
            ...d,
            customers: [...rows, ...d.customers],
            contacts: [
              ...rows
                .filter((x) => x.person)
                .map((x) => ({ ...x, cid: x.id, id: id() })),
              ...d.contacts,
            ],
          });
      },
    });
  }
  function popup() {
    let { mode, k, r, q } = modal;
    let title =
      mode === "search"
        ? "全局搜索"
        : mode === "import"
          ? "导入客户"
          : mode === "edit"
            ? (r.id ? "编辑" : "新建") + nav[k][2]
            : nav[k][2] + "详情";
    let results =
      mode === "search" && q.trim()
        ? Object.keys(fields)
            .flatMap((key) =>
              d[key]
                .filter((x) => matches(key, x, q))
                .map((x) => (
                  <button key={x.id} onClick={() => view(key, x)}>
                    <Tag s={nav[key][2]} />
                    {x.name || x.body || x.person || $(x.amount)}　
                    {client(x.cid)?.name}
                  </button>
                )),
            )
            .slice(0, 40)
        : [];
    return (
      <div
        className="shade"
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) M(null);
        }}
      >
        <section className="modal" key={title}>
          <div className="head">
            <h3>{title}</h3>
            <button onClick={() => M(null)}>
              <X />
            </button>
          </div>
          {mode === "edit" ? (
            form(k, r)
          ) : mode === "view" ? (
            detail(k, r)
          ) : mode === "import" ? (
            <>
              <p>选择 UTF-8 CSV，按公司名称和邮箱查重。公司名称必填。</p>
              <button
                className="blue"
                onClick={() =>
                  download(
                    "客户模板.csv",
                    "\ufeff" +
                      Object.keys(base)
                        .map((f) => label("customers", f))
                        .join(","),
                  )
                }
              >
                下载模板
              </button>
              <input
                type="file"
                accept=".csv"
                onChange={(e) => imports(e.target.files[0])}
              />
            </>
          ) : (
            <div className="related">
              <input
                autoFocus
                placeholder="搜索公司、联系人、订单等"
                value={q}
                onChange={(e) => M({ ...modal, q: e.target.value })}
              />
              {results.length ? results : q && <Empty />}
            </div>
          )}
        </section>
      </div>
    );
  }
  function settings() {
    return (
      <section className="panel summary">
        <h3>个人与企业信息</h3>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            save({ ...d, profile: Object.fromEntries(new FormData(e.target)) });
          }}
        >
          {["姓名", "企业名称", "月度订单目标 (USD)"].map((s, i) => {
            let f = ["name", "company", "goal"][i];
            return (
              <label key={f}>
                {s}
                <input
                  name={f}
                  required
                  type={i === 2 ? "number" : "text"}
                  min="1"
                  defaultValue={d.profile[f]}
                />
              </label>
            );
          })}
          <button className="primary">保存设置</button>
        </form>
        <h3>本机数据管理</h3>
        <p>当前使用本机 SQLite 数据库。邮件通过本机邮件客户端发送。</p>
        <button
          onClick={() =>
            download("Futai-" + today + ".json", JSON.stringify(d))
          }
        >
          导出完整备份
        </button>
        {d.demo && (
          <button
            onClick={() => {
              if (
                prompt(
                  "此操作将清空全部业务记录，包括自己新增的数据。请输入「清空」确认",
                ) === "清空"
              )
                save({
                  ...Object.fromEntries(
                    Object.keys(fields).map((k) => [k, []]),
                  ),
                  profile: d.profile,
                  demo: false,
                });
            }}
          >
            清空演示库并开始使用
          </button>
        )}
      </section>
    );
  }
  const dash = ["home", "stats"].includes(page);
  return (
    <div className={fold ? "app folded" : "app"}>
      <nav>
        <div className="brand">
          <svg width="34" height="35" viewBox="0 0 36 36">
            <path fill="#2763ff" d="M3 4Q3 2 6 2H35L28 11H13V28L3 35Z" />
            <path fill="#31a5ff" d="M16 14H28L21 23H16Z" />
          </svg>
          <strong>
            Futai <span>CRM</span>
          </strong>
        </div>
        {Object.entries(nav).map(([k, [s, I]]) => (
          <React.Fragment key={k}>
            {["leads", "products", "stats"].includes(k) && (
              <div className="group">
                {
                  {
                    leads: "客户与销售",
                    products: "交易管理",
                    stats: "分析与设置",
                  }[k]
                }
              </div>
            )}
            <button
              title={s}
              className={page === k ? "current" : ""}
              onClick={() => go(k)}
            >
              <I />
              <span>{s}</span>
              {k === "tasks" && !!todo.length && <b>{todo.length}</b>}
            </button>
          </React.Fragment>
        ))}
      </nav>
      <div className="main">
        <header>
          <button aria-label="切换侧栏" onClick={() => F(!fold)}>
            <PanelLeft size={19} />
          </button>
          <i />
          <span>{d.profile.company}</span>
          <button className="search" onClick={search}>
            <Search />
            全局搜索<kbd>Ctrl K</kbd>
          </button>
          <button
            className="bell"
            onClick={() => go("tasks", "已逾期")}
            title="逾期待办"
          >
            <Bell />
            {late.length > 0 && <i />}
          </button>
          <i />
          <button className="user" onClick={() => go("settings")}>
            <b>{d.profile.name.slice(0, 1)}</b>
            {d.profile.name}
            <ChevronDown size={14} />
          </button>
        </header>
        <main>
          <div className="title">
            <h1>{nav[page][0]}</h1>
            {page === "home" && (
              <span>
                {new Date().getMonth() + 1}月{new Date().getDate()}日　星期
                {"日一二三四五六"[new Date().getDay()]}
              </span>
            )}
            <div />
            {dash && (
              <Select
                value={range}
                list={["近7天", "近30天", "本月", "近90天"]}
                onChange={R}
              />
            )}
            {page !== "settings" && (
              <button
                className="primary"
                onClick={() => (dash ? U(!menu) : edit(page))}
              >
                <Plus size={17} />
                {dash ? "快速新建" : "新建" + nav[page][2]}
                {dash && <ChevronDown size={14} />}
              </button>
            )}
            {menu && (
              <>
                <div className="cover" onClick={() => U(false)} />
                <section className="menu panel">
                  {[
                    "customers",
                    "leads",
                    "tasks",
                    "logs",
                    "deals",
                    "quotes",
                    "orders",
                    "payments",
                  ].map((k) => {
                    let Icon = nav[k][1];
                    return (
                      <button key={k} onClick={() => edit(k)}>
                        <Icon />
                        新建{nav[k][2]}
                      </button>
                    );
                  })}
                </section>
              </>
            )}
          </div>
          {page === "mail" && (
            <p>邮件草稿 · 在客户档案中撰写邮件，保存后可用本机邮箱发送。</p>
          )}
          {dash ? dashboard() : page === "settings" ? settings() : table(page)}
        </main>
      </div>
      {modal && popup()}
      {notice && <div className="toast">{notice}</div>}
    </div>
  );
}
function Flag({ r }) {
  return countries[r?.country] ? (
    <img
      width="20"
      height="15"
      src={"/flags/" + countries[r.country] + ".svg"}
      alt={r.country}
    />
  ) : null;
}
function Tag({ s }) {
  return (
    <span
      className={
        "tag t" +
        (["报价", "电话", "商务谈判", "生产中", "B级"].includes(s)
          ? 1
          : ["会议", "WhatsApp", "方案报价"].includes(s)
            ? 2
            : ["回款", "已完成", "已接受", "赢单", "A级"].includes(s)
              ? 3
              : ["已逾期", "输单", "已取消"].includes(s)
                ? 4
                : 0)
      }
    >
      {s}
    </span>
  );
}
function Empty() {
  return <div className="empty">暂无记录</div>;
}
async function init() {
  let { version, body } = await (await fetch("/api")).json(),
    data = body ? JSON.parse(body) : seed();
  if (!body) {
    let res = await fetch("/api", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ version, data }),
    });
    if (res.status === 409) return init();
    if (!res.ok) throw Error();
    version++;
  }
  createRoot(document.querySelector("#root")).render(
    <App initial={data} ver={version} />,
  );
}
init().catch(
  () =>
    (document.querySelector("#root").textContent =
      "无法加载数据，请检查本地服务并刷新。"),
);
