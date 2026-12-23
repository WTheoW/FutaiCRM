import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  LayoutDashboard,
  Users,
  Mail,
  BriefcaseBusiness,
  FileText,
  Package,
  SquareCheckBig,
  ChartNoAxesCombined,
  Settings,
  Search,
  Bell,
  ChevronsUpDown,
  Plus,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  PanelLeft,
  Sparkles,
  X,
  ArrowUpRight,
  ArrowDownRight,
  Check,
  Trash2,
  Copy,
  ArrowRight,
  Globe2,
  Layers,
  Hexagon,
  Triangle,
  Sun,
  Diamond,
  Boxes,
  Wallet,
  Target,
  ThumbsDown,
  Orbit,
} from "lucide-react";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import "./style.css";
const nav = {
  home: ["工作台", LayoutDashboard],
  clients: ["客户管理", Users, "客户"],
  deals: ["商机管理", BriefcaseBusiness, "商机"],
  mail: ["询盘中心", Mail, "询盘"],
  quotes: ["报价管理", FileText, "报价单"],
  products: ["产品库", Package, "产品"],
  tasks: ["跟进待办", SquareCheckBig, "待办"],
  report: ["数据分析", ChartNoAxesCombined],
  settings: ["系统设置", Settings],
  notes: ["跟进记录", FileText, "跟进记录"],
};
const stages = ["初步接洽", "需求确认", "已报价", "商务谈判", "赢单", "输单"];
const statuses = {
  clients: ["潜在客户", "重点客户", "合作客户"],
  quotes: ["草稿", "已发送", "已接受", "已拒绝"],
  mail: ["待处理", "已跟进", "已转商机"],
  tasks: ["电话", "邮件", "会议", "跟进"],
  deals: stages,
};
const day = (n = 0) => {
  let d = new Date();
  d.setDate(d.getDate() - n);
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()]
    .map((x) => ("0" + x).slice(x > 99 ? -4 : -2))
    .join("-");
};
const money = (n) =>
  "$" + Number(n).toLocaleString("en-US", { maximumFractionDigits: 2 });
const color = ["#7054ed", "#3986f8", "#11b296", "#f59338", "#e45f84"];
const logo = [Triangle, Layers, Hexagon, Globe2, Sun, Diamond, Boxes, Orbit];
const companyLogo = (n) => {
  let i = [
    "Apex",
    "Nordic",
    "Vertex",
    "Oceanic",
    "Lumina",
    "Atlas",
    "Pioneer",
    "BluePeak",
  ].indexOf(n?.split(" ")[0]);
  if (i < 0) i = (n?.length || 0) % 8;
  let Icon = logo[i];
  return (
    <b
      className="logo"
      style={{
        background: [
          "#4178ef",
          "#1ab8a0",
          "#8961e8",
          "#1bafd9",
          "#ffa43f",
          "#fa718e",
          "#424257",
          "#735cec",
        ][i],
      }}
    >
      <Icon size={17} strokeWidth={2.6} />
    </b>
  );
};
async function api(path, body, method, stream) {
  let res = await fetch("/api/" + path, {
    method: method || (body ? "POST" : "GET"),
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + (sessionStorage.keyCRM || ""),
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    let err = await res.json();
    throw Error(
      res.status === 422 ? "请检查必填项和数据格式" : err.detail || "请求失败",
    );
  }
  if (!stream) return res.json();
  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let buf = "",
    text = "",
    id;
  while (true) {
    let { done, value } = await reader.read();
    if (done) break;
    buf += value;
    let parts = buf.split("\n\n");
    buf = parts.pop();
    for (let part of parts) {
      let a = JSON.parse(part.slice(6));
      text += a.delta;
      id = a.log_id;
      stream(text);
    }
  }
  return { text, log_id: id };
}
function Trend({ data }) {
  let [days, set] = useState(7);
  let dataset = Array.from({ length: days }, (_, i) => {
    let d = day(days - 1 - i);
    return {
      date: d.slice(5).replace("-", "/"),
      新增客户: data.clients.filter((x) => x.date === d).length,
      新增商机: data.deals.filter((x) => x.date === d).length,
    };
  });
  return (
    <section className="card trend">
      <div className="row">
        <h3>业务趋势</h3>
        <select value={days} onChange={(e) => set(+e.target.value)}>
          {[7, 14, 30].map((n) => (
            <option key={n} value={n}>
              近 {n} 天
            </option>
          ))}
        </select>
      </div>
      <div className="legend">
        <i />
        新增客户
        <i />
        新增商机
      </div>
      <div style={{ height: 218 }}>
        <ResponsiveContainer>
          <AreaChart
            data={dataset}
            margin={{ left: -30, right: 20, top: 10, bottom: 0 }}
          >
            <CartesianGrid
              vertical={false}
              strokeDasharray="4 4"
              stroke="#e9eaf3"
            />
            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              dy={9}
              height={32}
              minTickGap={18}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
              dx={-6}
            />
            <Tooltip
              contentStyle={{
                borderRadius: 10,
                border: "none",
                boxShadow: "0 3px 20px #17174214",
              }}
            />
            {["新增客户", "新增商机"].map((k, i) => {
              let s = i ? "#17bca5" : "#7054f5";
              return (
                <React.Fragment key={k}>
                  <defs>
                    <linearGradient id={"g" + i} x1="0" x2="0" y1="0" y2="1">
                      <stop stopColor={s} stopOpacity=".19" />
                      <stop offset="100%" stopColor={s} stopOpacity=".01" />
                    </linearGradient>
                  </defs>
                  <Area
                    isAnimationActive={false}
                    dataKey={k}
                    type="monotone"
                    strokeWidth={3}
                    stroke={s}
                    dot={
                      days === 7
                        ? { r: 3.6, fill: "white", strokeWidth: 2 }
                        : false
                    }
                    fill={"url(#g" + i + ")"}
                  />
                </React.Fragment>
              );
            })}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
function Stats({ data, go }) {
  const metrics = [
    ["客户总数", Users, "clients"],
    ["进行中商机", BriefcaseBusiness, "deals"],
    ["预计成交额", Wallet, "deals"],
    ["成交金额", Target, "deals"],
  ];
  return (
    <div className="stats">
      {metrics.map(([label, I, k], i) => {
        let rows = data[k].filter(
          (x) =>
            !i ||
            (i === 3
              ? x.stage === "赢单"
              : !stages.slice(-2).includes(x.stage)),
        );
        let count = (rs) =>
          i < 2 ? rs.length : money(rs.reduce((a, b) => a + b.amount, 0));
        let week = (n) =>
          rows
            .filter((r) => r.date >= day(6 + n) && r.date <= day(n))
            .reduce((a, b) => a + (i >= 2 ? b.amount : 1), 0);
        let prev = week(7),
          change = prev ? ((week(0) - prev) / prev) * 100 : null,
          Up = change < 0 ? ArrowDownRight : ArrowUpRight;
        let vals = Array.from({ length: 14 }, (_, n) =>
          rows
            .filter((r) => r.date === day(13 - n))
            .reduce((a, b) => a + (i >= 2 ? b.amount : 1), 0),
        );
        let path = vals
          .map((v, j) => {
            let y = 40 - (36 * v) / Math.max(...vals, 1);
            return j
              ? " S" + (j * 7 - 3) + " " + y + " " + j * 7 + " " + y
              : "M0 " + y;
          })
          .join("");
        return (
          <button
            key={label}
            className="card metric"
            onClick={() => go(k, i === 3 ? "赢单" : i ? "进行中" : "")}
            style={{ "--accent": color[i] }}
          >
            <div>
              <span className="icon">
                <I size={19} />
              </span>
              {label}
            </div>
            <strong>{count(rows)}</strong>
            <small>
              较上周{" "}
              <b style={{ color: change < 0 ? "#eb6474" : "#08ae83" }}>
                <Up size={15} />
                {change == null ? "—" : Math.abs(change).toFixed(1) + "%"}
              </b>
            </small>
            <svg viewBox="0 0 92 48">
              <defs>
                <linearGradient id={"s" + i} x1="0" y1="0" x2="0" y2="1">
                  <stop stopColor={color[i]} stopOpacity=".24" />
                  <stop offset="100%" stopColor={color[i]} stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={path + " L91 48H0Z"} fill={"url(#s" + i + ")"} />
              <path d={path} fill="none" stroke={color[i]} strokeWidth="2.3" />
            </svg>
          </button>
        );
      })}
    </div>
  );
}
function App() {
  let [data, D] = useState(),
    [page, P] = useState("home"),
    [modal, M] = useState(),
    [menu, U] = useState(""),
    [search, S] = useState(""),
    [filter, F] = useState(""),
    [query, Q] = useState(""),
    [toast, T] = useState(""),
    [collapsed, C] = useState(false),
    [offset, O] = useState(0),
    [busy, B] = useState(false),
    [result, R] = useState(),
    [lang, L] = useState("英语"),
    [name, N] = useState(localStorage.salesName || "林晓");
  const load = () =>
    api("data")
      .then(D)
      .catch((e) => T(e.message));
  useEffect(() => {
    load();
  }, []);
  useEffect(() => {
    let listener = (e) => {
      if (!busy && e.key === "Escape") {
        M(null);
        U("");
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        document.querySelector("#global")?.focus();
      }
    };
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, [busy]);
  useEffect(() => {
    if (toast) {
      let id = setTimeout(() => T(""), 3200);
      return () => clearTimeout(id);
    }
  }, [toast]);
  if (!data)
    return (
      <form
        className="login card"
        onSubmit={(e) => {
          e.preventDefault();
          sessionStorage.keyCRM = e.target.pass.value;
          load();
        }}
      >
        <h2>Futai CRM</h2>
        <p>{toast || "连接工作区"}</p>
        <input name="pass" type="password" placeholder="工作区密钥" />
        <button className="primary">进入工作区</button>
      </form>
    );
  const go = (p, f = "") => {
    if (innerWidth <= 900) C(false);
    P(p);
    U("");
    M(null);
    S("");
    F(f);
    Q("");
    O(0);
    window.scrollTo(0, 0);
  };
  const open = (k, x = {}) => {
    U("");
    S("");
    R(k === "mail" && !x.deal ? x.extraction : null);
    M({
      k,
      v: {
        date: day(),
        stage: stages[0],
        status: statuses[k]?.[0],
        time: "10:00",
        tag: "电话",
        channel: "邮件",
        ...x,
      },
    });
  };
  const { k, v } = modal || {},
    set = (key, val) => M((m) => ({ ...m, v: { ...m.v, [key]: val } }));
  const client = (id) => data.clients.find((x) => x.id === +id)?.name || "—";
  const tasks = data.tasks
      .filter((x) => x.date === day())
      .sort((a, b) => a.time.localeCompare(b.time)),
    pending = tasks.filter((x) => !x.done),
    inbox = data.mail.filter((x) => x.status === "待处理");
  const save = async (kind, value, quick = false, del = false) => {
    if (busy) return;
    B(true);
    try {
      await api(
        kind + (del ? "/" + value.id : ""),
        del ? undefined : value,
        del ? "DELETE" : "POST",
      );
      if (!quick) {
        M(null);
        T(del ? "已删除" : "已保存");
      }
      await load();
      if (kind === "mail") setTimeout(load, 1200);
    } catch (e) {
      T(e.message);
    } finally {
      B(false);
    }
  };
  const ai = async (action) => {
    B(true);
    R(null);
    try {
      let path =
        action === "extract"
          ? "opportunities/extract"
          : action === "diagnose"
            ? "opportunities/" + v.id + "/diagnose"
            : action === "translate"
              ? "translate"
              : "compose/reply";
      let a = await api(
        "v1/ai/" + path,
        {
          text: (action === "polish" ? v.draft : v.note) || "",
          language: lang,
          mode: action === "polish" ? "polish" : "reply",
        },
        undefined,
        path === "compose/reply" ? (text) => R({ text }) : null,
      );
      R(a);
      load();
    } catch (e) {
      T(e.message);
    } finally {
      B(false);
    }
  };
  const feedback = (f) =>
    result.log_id &&
    api("v1/ai/feedback", { log_id: result.log_id, feedback: f }).catch((e) =>
      T(e.message),
    );
  const match = (x, q) =>
    [x.name, x.email, x.contact, x.country, x.sku, x.note, client(x.client)]
      .join(" ")
      .toLowerCase()
      .includes(q.trim().toLowerCase());
  const list = (data[page] || []).filter(
    (x) =>
      match(x, query) &&
      (!filter ||
        (filter === "进行中"
          ? !stages.slice(-2).includes(x.stage)
          : filter === "今日待办"
            ? x.date === day()
            : filter ===
              (page === "tasks"
                ? x.tag
                : page === "deals"
                  ? x.stage
                  : x.status))),
  );
  const task = (x) => (
    <div className={"task " + (x.done ? "done" : "")} key={x.id}>
      <button
        aria-label="切换完成状态"
        className="check"
        onClick={() => save("tasks", { ...x, done: !x.done }, true)}
      >
        {x.done && <Check size={13} />}
      </button>
      <button onClick={() => open("tasks", x)}>
        <span>{x.name}</span>
        <small>
          {page === "tasks" ? x.date + "  " : ""}
          {x.time}
        </small>
      </button>
      {badge(x.tag, statuses.tasks)}
    </div>
  );
  function badge(label, opts) {
    const c =
      color[
        (["赢单", "已接受", "合作客户"].includes(label)
          ? 2
          : label === "输单"
            ? 4
            : Math.max(0, opts.indexOf(label))) % 5
      ];
    return (
      <span className="badge" style={{ color: c, background: c + "17" }}>
        {label}
      </span>
    );
  }
  function table(kind, rows) {
    let fields = {
      clients: [
        "客户名称",
        "国家 / 地区",
        "联系人",
        "邮箱",
        "客户类型",
        "创建日期",
      ],
      deals: [
        "商机名称",
        "关联客户",
        "商机金额",
        "商机阶段",
        "预计成交日期",
        "负责人",
      ],
      quotes: ["报价名称", "客户名称", "报价金额", "状态", "报价日期"],
      mail: ["询盘主题", "客户名称", "来源渠道", "状态", "接收日期"],
      products: ["产品名称", "产品型号", "规格与报价", "录入日期"],
    }[kind];
    return !rows.length ? (
      <p className="empty">暂无记录</p>
    ) : kind === "tasks" ? (
      rows.map(task)
    ) : (
      <div className="scroll">
        <table>
          <thead>
            <tr>
              {fields.map((h) => (
                <th key={h}>{h}</th>
              ))}
              <th />
            </tr>
          </thead>
          <tbody>
            {rows.map((x) => {
              let n = client(x.client),
                company = (
                  <span className="company">
                    {companyLogo(n)}
                    {n}
                  </span>
                ),
                status = badge(
                  kind === "deals" ? x.stage : x.status,
                  statuses[kind] || [],
                );
              if (
                kind === "mail" &&
                x.extraction?.should_create_opportunity &&
                !x.deal
              )
                status = badge("待确认商机", ["待确认商机"]);
              let values = {
                clients: [
                  <span className="company">
                    {companyLogo(x.name)}
                    {x.name}
                  </span>,
                  x.country,
                  x.contact,
                  x.email,
                  status,
                  x.date,
                ],
                deals: [
                  x.name,
                  company,
                  <b>{money(x.amount)}</b>,
                  status,
                  x.due,
                  <span className="company">
                    <span className="face mini">{name[0]}</span>
                    {name}
                  </span>,
                ],
                quotes: [x.name, company, money(x.amount), status, x.date],
                mail: [x.name, company, x.channel, status, x.date],
                products: [x.name, x.sku, x.note, x.date],
              }[kind];
              return (
                <tr key={x.id} onClick={() => open(kind, x)}>
                  {values.map((a, j) => (
                    <td key={j}>{a || "—"}</td>
                  ))}
                  <td>
                    <ChevronRight size={16} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  }
  function dropdown(key, content) {
    return (
      menu === key && (
        <div onClick={(e) => e.stopPropagation()} className="drop">
          {content}
        </div>
      )
    );
  }
  let all = Object.keys(nav).filter((x) => data[x] && x !== "notes"),
    home = page === "home",
    report = page === "report";
  let found = all.flatMap((kind) =>
    data[kind]
      .filter((x) => match(x, search))
      .slice(0, 3)
      .map((x) => (
        <button key={x.id} onClick={() => open(kind, x)}>
          <small>{nav[kind][2]}</small>
          {x.name}
        </button>
      )),
  );
  let navItem = (id) => {
    let [label, I] = nav[id];
    return (
      <button
        title={label}
        key={id}
        className={page === id ? "active" : ""}
        onClick={() => go(id)}
      >
        <I />
        {label}
        {id === "mail" && !!inbox.length && <em>{inbox.length}</em>}
      </button>
    );
  };
  let now = new Date(),
    hour = now.getHours();
  return (
    <div className={collapsed ? "shell folded" : "shell"} onClick={() => U("")}>
      <aside>
        <div className="brand">
          <svg width="34" height="36" viewBox="0 0 36 36">
            <path fill="#6951f3" d="M2 4Q2 2 5 2H35L28 11H12V28L2 35Z" />
            <path fill="#9278ff" d="M12 14H27L20 23H12Z" />
            <path fill="#4934c8" d="M2 4L12 11V28L2 35Z" />
          </svg>
          <b>
            Futai <span>CRM</span>
          </b>
        </div>
        <nav>
          <small>业务中心</small>
          {[
            "home",
            "clients",
            "deals",
            "mail",
            "quotes",
            "products",
            "tasks",
          ].map(navItem)}
          <hr />
          <small>分析与管理</small>
          {["report", "settings"].map(navItem)}
        </nav>
        <div className="bottom">
          <button className="credits" onClick={() => go("settings")}>
            <b>
              <Sparkles size={17} /> AI 助手
            </b>
            <small>{data.online ? "已连接模型" : "本地规则模式"}</small>
            <svg viewBox="0 0 180 55" preserveAspectRatio="none">
              {Array.from({ length: 16 }, (_, i) => (
                <path
                  key={i}
                  d={
                    "M-5 " +
                    (18 + i * 3) +
                    " Q50 " +
                    (76 - i * 2) +
                    " 100 " +
                    (34 + i) +
                    " T190 " +
                    (5 + i * 3)
                  }
                  stroke="#a68cfb"
                  strokeOpacity=".38"
                  fill="none"
                />
              ))}
            </svg>
          </button>
          <button className="account" onClick={() => go("settings")}>
            <span className="face">{name[0]}</span>
            <b>
              {name}
              <small>销售经理</small>
            </b>
            <ChevronsUpDown size={16} />
          </button>
        </div>
      </aside>
      <main>
        <header>
          <button className="panel" onClick={() => C(!collapsed)}>
            <PanelLeft size={19} />
          </button>
          <span>{nav[page][0]}</span>
          <div
            className="global"
            onClick={(e) => {
              e.stopPropagation();
              U("search");
            }}
          >
            <Search size={17} />
            <input
              id="global"
              placeholder="搜索客户、商机、询盘..."
              value={search}
              onChange={(e) => {
                S(e.target.value);
                U("search");
              }}
            />
            <kbd>Ctrl K</kbd>
            {search.trim() &&
              dropdown("search", found.length ? found : <p>暂无匹配记录</p>)}
          </div>
          <div className="relative">
            <button
              aria-label="通知"
              onClick={(e) => {
                e.stopPropagation();
                U(menu === "bell" ? "" : "bell");
              }}
              className="bell"
            >
              <Bell size={20} />
              {pending.length + inbox.length > 0 && <i />}
            </button>
            {dropdown(
              "bell",
              <>
                <button onClick={() => go("mail", "待处理")}>
                  {inbox.length} 条询盘待处理
                </button>
                <button onClick={() => go("tasks", "今日待办")}>
                  {pending.length} 项今日待办未完成
                </button>
              </>,
            )}
          </div>
          <button onClick={() => go("settings")} className="face">
            {name[0]}
          </button>
        </header>
        <article>
          <div className="heading row">
            <div>
              <h1>
                {home
                  ? (hour < 6
                      ? "凌晨"
                      : hour < 12
                        ? "上午"
                        : hour < 14
                          ? "中午"
                          : hour < 18
                            ? "下午"
                            : "晚上") +
                    "好，" +
                    name
                  : nav[page][0]}
                {home && <span className="wave">👋</span>}
              </h1>
              {home && (
                <p>
                  {now.getFullYear()}年{now.getMonth() + 1}月{now.getDate()}
                  日　星期{"日一二三四五六"[now.getDay()]}
                </p>
              )}
            </div>
            {page !== "settings" && !report && (
              <div className="relative">
                <button
                  className="primary"
                  onClick={(e) => {
                    e.stopPropagation();
                    home ? U(menu === "new" ? "" : "new") : open(page);
                  }}
                >
                  <Plus size={18} />
                  {home ? "快速新建" : "新建" + nav[page][2]}
                  {home && <ChevronDown size={15} />}
                </button>
                {dropdown(
                  "new",
                  all.map((a) => {
                    let I = nav[a][1];
                    return (
                      <button key={a} onClick={() => open(a)}>
                        <I size={17} />
                        新建{nav[a][2]}
                      </button>
                    );
                  }),
                )}
              </div>
            )}
          </div>
          {home || report ? (
            <>
              <Stats data={data} go={go} />
              <div className="split">
                <Trend data={data} />
                {home ? (
                  <section className="card today">
                    <div className="row">
                      <h3>
                        今日待办 <em>{pending.length}</em>
                      </h3>
                      <button
                        className="add"
                        aria-label="新增待办"
                        onClick={() => open("tasks")}
                      >
                        <Plus size={17} />
                      </button>
                    </div>
                    <div className="taskbody">
                      {tasks.length ? (
                        tasks.map(task)
                      ) : (
                        <p className="empty">今天暂无待办</p>
                      )}
                    </div>
                    <button className="all" onClick={() => go("tasks")}>
                      查看全部待办 <ChevronRight size={15} />
                    </button>
                  </section>
                ) : (
                  <section className="card">
                    <h3>商机阶段分布</h3>
                    {stages.map((s, i) => {
                      let n = data.deals.filter((x) => x.stage === s).length;
                      return (
                        <button
                          className="bar"
                          key={s}
                          onClick={() => go("deals", s)}
                        >
                          {s}
                          <i
                            style={{
                              width:
                                (n / Math.max(1, data.deals.length)) * 60 + "%",
                              background: color[i % 5],
                            }}
                          />
                          {n}
                        </button>
                      );
                    })}
                  </section>
                )}
              </div>
              <section className="card recent">
                <div className="row">
                  <h3>{home ? "最新商机" : "成交金额排名"}</h3>
                  <button onClick={() => go("deals", home ? "" : "赢单")}>
                    查看全部 <ChevronRight size={15} />
                  </button>
                </div>
                {table(
                  "deals",
                  (home
                    ? data.deals
                    : data.deals
                        .filter((x) => x.stage === "赢单")
                        .sort((a, b) => b.amount - a.amount)
                  ).slice(0, 5),
                )}
              </section>
            </>
          ) : page === "settings" ? (
            <section className="card settings">
              <h3>工作区 · {data.space}</h3>
              <p>销售经理　/　结算货币 USD</p>
              <form
                className="actions"
                onSubmit={(e) => {
                  e.preventDefault();
                  const n = e.target.sales.value.trim();
                  if (n) {
                    N(n);
                    localStorage.salesName = n;
                    T("已更新本机显示名称");
                  }
                }}
              >
                <input
                  name="sales"
                  aria-label="显示名称"
                  defaultValue={name}
                  required
                  maxLength={12}
                />
                <button className="light">保存显示名称</button>
                <button
                  type="button"
                  className="light"
                  onClick={() => {
                    const a = document.createElement("a");
                    a.href = URL.createObjectURL(
                      new Blob([JSON.stringify(data)], {
                        type: "application/json",
                      }),
                    );
                    a.download = "Futai-" + day() + ".json";
                    a.click();
                    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
                  }}
                >
                  导出工作区数据
                </button>
              </form>
              <h3>AI 助手</h3>
              <p>
                {data.online
                  ? "在线模型已配置"
                  : "本地规则模式 · 可提取型号和数量、诊断商机、生成模板草稿。翻译和润色需要配置模型。"}
              </p>
              <p>
                本月已使用 {data.used} / {data.limit} Tokens
              </p>
              <progress value={data.used} max={data.limit} />
              <p>询盘由人工录入，回复仅保存为草稿。</p>
              {sessionStorage.keyCRM && (
                <button
                  onClick={() => {
                    delete sessionStorage.keyCRM;
                    location.reload();
                  }}
                >
                  退出工作区
                </button>
              )}
            </section>
          ) : (
            <section className="card listing">
              <div className="tools">
                <input
                  placeholder={"搜索" + nav[page][2]}
                  value={query}
                  onChange={(e) => {
                    Q(e.target.value);
                    O(0);
                  }}
                />
                {statuses[page] && (
                  <select
                    value={filter}
                    onChange={(e) => {
                      F(e.target.value);
                      O(0);
                    }}
                  >
                    <option value="">全部{nav[page][2]}</option>
                    {[
                      ...(page === "deals"
                        ? ["进行中"]
                        : page === "tasks"
                          ? ["今日待办"]
                          : []),
                      ...statuses[page],
                    ].map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                )}
                <small>共 {list.length} 条</small>
              </div>
              {table(page, list.slice(offset, offset + 12))}
              <footer>
                <button disabled={!offset} onClick={() => O(offset - 12)}>
                  <ChevronLeft size={16} />
                  上一页
                </button>
                {offset / 12 + 1} / {Math.ceil(list.length / 12) || 1}
                <button
                  disabled={offset + 12 >= list.length}
                  onClick={() => O(offset + 12)}
                >
                  下一页
                  <ChevronRight size={16} />
                </button>
              </footer>
            </section>
          )}
        </article>
      </main>
      {modal && renderForm()}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
  function renderForm() {
    let field = (
      key,
      label,
      type = "text",
      required = false,
      wide = false,
      disabled = false,
    ) => {
      let opts = Array.isArray(type),
        props = {
          value: v[key] ?? "",
          required,
          disabled,
          onChange: (e) => {
            if (key === "note") R(null);
            set(key, e.target.value);
          },
        };
      return (
        <label className={wide ? "wide" : ""}>
          {label}
          {required && <sup> *</sup>}
          {opts ? (
            <select {...props}>
              <option value="" disabled={required}>
                请选择
              </option>
              {type.map((o) =>
                typeof o === "string" ? (
                  <option key={o}>{o}</option>
                ) : (
                  <option value={o.id} key={o.id}>
                    {o.name}
                  </option>
                ),
              )}
            </select>
          ) : type === "area" ? (
            <textarea {...props} rows={key === "draft" ? 7 : 4} />
          ) : (
            <input
              {...props}
              type={type}
              min={type === "number" ? 0 : undefined}
              step={type === "number" ? ".01" : undefined}
              maxLength={key === "name" ? 180 : undefined}
            />
          )}
        </label>
      );
    };
    let mail = k === "mail",
      deal = k === "deals",
      customer = k === "clients",
      draft = result?.suggested_draft || result?.text;
    let related = (kind, id) => data[kind].filter((r) => r.client === id);
    let btn = (a, n) => (
      <button
        type="button"
        disabled={busy}
        className="light"
        onClick={() => ai(a)}
      >
        {n}
      </button>
    );
    return (
      <div
        className="veil"
        onMouseDown={(e) => {
          if (e.target === e.currentTarget && !busy) M(null);
        }}
      >
        <form
          className="drawer"
          onSubmit={(e) => {
            e.preventDefault();
            save(k, {
              ...v,
              client: v.client ? +v.client : null,
              deal: v.deal ? +v.deal : null,
            });
          }}
        >
          <div className="row">
            <h3>{v.id ? nav[k][2] + "详情" : "新建" + nav[k][2]}</h3>
            <button type="button" disabled={busy} onClick={() => M(null)}>
              <X size={21} />
            </button>
          </div>
          <div className="contents">
            <div className="fields">
              {field(
                "name",
                {
                  clients: "公司名称",
                  tasks: "待办事项",
                  mail: "询盘主题",
                  notes: "跟进主题",
                }[k] || nav[k][2] + "名称",
                "text",
                true,
                true,
              )}
              {["deals", "quotes", "tasks", "mail", "notes"].includes(k) &&
                field(
                  "client",
                  "关联客户",
                  data.clients,
                  k !== "tasks",
                  true,
                  !!v.source || !!v.deal || (deal && !!v.id),
                )}
              {!data.clients.length && !customer && k !== "products" && (
                <button
                  type="button"
                  className="light"
                  onClick={() => open("clients")}
                >
                  先新建客户
                </button>
              )}
              {customer && (
                <>
                  {field("country", "国家 / 地区")}
                  {field("status", "客户类型", statuses.clients, true)}
                  {field("contact", "联系人")}
                  {field("email", "邮箱", "email")}
                </>
              )}
              {k === "products" && field("sku", "产品型号", "text", true, true)}
              {k === "quotes" && (
                <>
                  {field(
                    "deal",
                    "关联商机",
                    related("deals", +v.client),
                    false,
                    true,
                  )}
                  {field("status", "报价状态", statuses.quotes, true)}
                </>
              )}
              {(deal || k === "quotes") &&
                field("amount", "金额 (USD)", "number", true)}
              {deal && (
                <>
                  {field("stage", "商机阶段", stages, true)}
                  {field("due", "预计成交日期", "date")}
                </>
              )}
              {mail && (
                <>
                  {field(
                    "channel",
                    "来源渠道",
                    ["邮件", "WhatsApp", "阿里国际站"],
                    true,
                  )}
                  {field(
                    "status",
                    "处理状态",
                    v.deal ? statuses.mail : statuses.mail.slice(0, 2),
                    true,
                    false,
                    !!v.deal,
                  )}
                </>
              )}
              {k === "tasks" && (
                <>
                  {field("date", "跟进日期", "date", true)}
                  {field("time", "时间", "time", true)}
                  {field("tag", "跟进方式", statuses.tasks, true)}
                </>
              )}
              {field(
                "note",
                mail
                  ? "询盘正文"
                  : k === "products"
                    ? "规格、包装与阶梯价"
                    : k === "notes"
                      ? "跟进内容"
                      : "备注",
                "area",
                mail || k === "notes",
                true,
              )}
            </div>
            {customer && v.id && (
              <section className="sub">
                <div className="actions">
                  {["notes", "tasks", "deals", "mail"].map((a) => (
                    <button
                      type="button"
                      key={a}
                      className="light"
                      onClick={() => open(a, { client: v.id })}
                    >
                      + {nav[a][2]}
                    </button>
                  ))}
                </div>
                {["notes", "tasks", "deals", "mail", "quotes"].map((a) =>
                  related(a, v.id).map((x) => (
                    <button
                      type="button"
                      className="link"
                      key={x.id}
                      onClick={() => open(a, x)}
                    >
                      {nav[a][2]} · {x.name}　{x.date} {x.stage || x.status}
                      <ChevronRight size={15} />
                    </button>
                  )),
                )}
              </section>
            )}
            {deal && v.id && (
              <section className="sub">
                <button
                  type="button"
                  className="light"
                  onClick={() =>
                    open("quotes", {
                      name: v.name,
                      client: v.client,
                      amount: v.amount,
                      deal: v.id,
                    })
                  }
                >
                  + 新建报价单
                </button>
                <p>
                  {v.history?.map((h) => h.stage + " " + h.date).join(" → ") ||
                    v.stage + " " + v.changed}
                </p>
                {[...data.quotes, ...data.mail]
                  .filter((x) => x.deal === v.id)
                  .map((x) => (
                    <button
                      type="button"
                      className="link"
                      key={x.id}
                      onClick={() => open(x.channel ? "mail" : "quotes", x)}
                    >
                      {x.name} · {x.status}
                      <ChevronRight size={15} />
                    </button>
                  ))}
              </section>
            )}
            {mail && v.deal && (
              <button
                type="button"
                className="link"
                onClick={() =>
                  open(
                    "deals",
                    data.deals.find((x) => x.id === v.deal),
                  )
                }
              >
                查看关联商机 <ArrowRight size={16} />
              </button>
            )}
            {(mail || (deal && v.id)) && (
              <>
                <section className="ai">
                  <b>
                    <Sparkles size={17} /> AI 助手 ·{" "}
                    {data.online ? "在线模型" : "本地规则"}
                  </b>
                  <div className="actions">
                    {mail ? (
                      <>
                        {btn("extract", "提取商机")}
                        {btn("reply", "生成回复")}
                        {data.online && (
                          <>
                            <select
                              value={lang}
                              onChange={(e) => L(e.target.value)}
                            >
                              {[
                                "中文",
                                "英语",
                                "西班牙语",
                                "法语",
                                "德语",
                                "阿拉伯语",
                                "俄语",
                              ].map((a) => (
                                <option key={a}>{a}</option>
                              ))}
                            </select>
                            {btn("translate", "翻译")}
                            {v.draft && btn("polish", "润色草稿")}
                          </>
                        )}
                      </>
                    ) : (
                      btn("diagnose", "商机诊断")
                    )}
                  </div>
                  {busy && !result && <p>处理中…</p>}
                  {result && (
                    <div>
                      {result.intent && (
                        <>
                          <p>
                            {result.intent} · 意向分{" "}
                            {result.purchase_intent_score} / 100
                          </p>
                          <p>{result.summary}</p>
                          {result.products.map((p, i) => (
                            <p key={i}>
                              {p.product_name}　{p.quantity} {p.unit}　
                              {result.incoterm}　
                              {p.target_price != null
                                ? result.currency + " " + p.target_price
                                : ""}
                            </p>
                          ))}
                          {!v.deal &&
                            (v.id ? (
                              <button
                                type="button"
                                className="primary"
                                disabled={busy}
                                onClick={() => {
                                  feedback(1);
                                  open("deals", {
                                    source: v.id,
                                    client: v.client,
                                    name: result.suggested_title || v.name,
                                    note: [result.summary, v.note].join("\n"),
                                  });
                                }}
                              >
                                {result.should_create_opportunity
                                  ? "确认创建商机"
                                  : "手动转为商机"}
                              </button>
                            ) : (
                              <p>先保存询盘，再打开确认转商机。</p>
                            ))}
                        </>
                      )}
                      {result.win_risk_level && (
                        <>
                          <p>
                            风险等级 ·{" "}
                            {
                              { LOW: "低", MEDIUM: "中", HIGH: "高" }[
                                result.win_risk_level
                              ]
                            }
                          </p>
                          <p>{result.core_blockers.join("，")}</p>
                          {result.next_best_actions.map((x) => (
                            <p key={x}>建议 · {x}</p>
                          ))}
                        </>
                      )}
                      {draft && (
                        <>
                          <p>{draft}</p>
                          <div className="actions">
                            <button
                              type="button"
                              className="light"
                              disabled={busy}
                              onClick={() => {
                                set("draft", draft);
                                feedback(1);
                                R(null);
                              }}
                            >
                              采纳到草稿
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                feedback(-1);
                                R(null);
                              }}
                            >
                              <ThumbsDown size={16} />
                              不采纳
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </section>
                {field(
                  "draft",
                  "跟进草稿（仅保存，不发送）",
                  "area",
                  false,
                  true,
                )}
                {v.draft && (
                  <button
                    type="button"
                    className="light"
                    onClick={() =>
                      navigator.clipboard
                        .writeText(v.draft)
                        .then(() => T("已复制"))
                    }
                  >
                    <Copy size={14} />
                    复制草稿
                  </button>
                )}
              </>
            )}
          </div>
          <footer>
            {v.id && (
              <button
                className="delete"
                disabled={busy}
                type="button"
                onClick={() =>
                  confirm("确认删除这条记录？") && save(k, v, false, true)
                }
              >
                <Trash2 size={16} />
                删除
              </button>
            )}
            <button type="button" disabled={busy} onClick={() => M(null)}>
              取消
            </button>
            <button disabled={busy} className="primary">
              保存{nav[k][2]}
            </button>
          </footer>
        </form>
      </div>
    );
  }
}
createRoot(document.getElementById("root")).render(<App />);
