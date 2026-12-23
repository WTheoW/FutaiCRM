from datetime import date, timedelta
import random


def seed(add):
    rng = random.Random(14)

    def day(n):
        return str(date.today() - timedelta(days=n))

    names = [
        "Apex Industries",
        "Nordic Home",
        "Vertex Global",
        "Oceanic Trading",
        "Lumina Design",
        "Atlas Supply",
        "Pioneer GmbH",
        "BluePeak Ltd",
    ]
    countries = ["美国", "瑞典", "德国", "澳大利亚", "意大利", "英国", "德国", "加拿大"]
    people = [
        "James Wilson",
        "Anna Lind",
        "Thomas Weber",
        "Oliver Smith",
        "Sofia Rossi",
        "Lily Brown",
        "Lukas Klein",
        "Emma Lee",
    ]
    products = [
        "LED 工矿灯",
        "智能台灯",
        "太阳能路灯",
        "户外投光灯",
        "LED 灯带",
        "轨道射灯",
        "庭院灯",
        "LED 面板灯",
    ]
    for i, p in enumerate(products):
        add(
            "products",
            dict(
                name=p,
                sku=f"FT-{100 + i}",
                note=f"{20 + i * 10}W，MOQ 200 pcs，独立纸盒包装",
                date=day(34),
            ),
        )
    clients = []
    for d in range(59, -1, -1):
        count = [12, 19, 15, 26, 20, 32, 27][6 - d] if d < 7 else rng.randint(2, 12)
        for j in range(count):
            i = j % 8
            name = (
                names[i]
                if d == 0 and j < 8
                else rng.choice(
                    "West Nova Alba Solar Pearl Light Star Green East Sky Ever Bright".split()
                )
                + rng.choice("line tech bay link".split())
                + " "
                + str(100 + len(clients))
            )
            clients.append(
                add(
                    "clients",
                    dict(
                        name=name,
                        country=countries[i],
                        contact=people[i],
                        email="sales@" + name.lower().replace(" ", "") + ".example",
                        date=day(d),
                        status=rng.choice(["潜在客户", "重点客户", "合作客户"]),
                    ),
                )
            )
        for j in reversed(
            range([5, 9, 7, 14, 10, 18, 15][6 - d] if d < 7 else rng.randint(1, 6))
        ):
            i = j % 8
            cid = clients[-count + j]
            stage = (
                ["需求确认", "商务谈判", "已报价", "初步接洽", "赢单"][j]
                if not d and j < 5
                else rng.choice(
                    ["初步接洽", "需求确认", "商务谈判", "已报价", "赢单", "输单"]
                )
            )
            amount = (
                [28500, 16800, 42000, 12500, 9600][j]
                if not d and j < 5
                else rng.randint(8, 125) * 100
            )
            deal = add(
                "deals",
                dict(
                    name=products[i] + "采购",
                    client=cid,
                    amount=amount,
                    stage=stage,
                    date=day(d),
                    changed=day(d),
                    due=day(-14),
                ),
            )
            if stage == "已报价":
                add(
                    "quotes",
                    dict(
                        name=products[i],
                        client=cid,
                        amount=amount,
                        deal=deal,
                        date=day(d),
                        status="已发送",
                    ),
                )
    for i, (t, n, tag) in enumerate(
        [
            ("09:30", "跟进 Apex 采购需求", "电话"),
            ("11:00", "发送 Nordic 样品报价", "邮件"),
            ("14:00", "Vertex 产品演示会议", "会议"),
            ("16:30", "确认 Oceanic 交货时间", "跟进"),
            ("17:30", "回访 Lumina Design", "电话"),
        ]
    ):
        add(
            "tasks",
            dict(
                name=n,
                time=t,
                tag=tag,
                date=day(0),
                client=clients[-27 + i],
                done=False,
            ),
        )
    for i in range(3):
        add(
            "mail",
            dict(
                name=products[i] + "询价",
                client=clients[-27 + i],
                note=f"Hi, please quote {500 + i * 200} pcs of FT-{100 + i}, FOB Shanghai. What is the lead time?",
                date=day(0),
                status="待处理",
                channel=["邮件", "WhatsApp", "阿里国际站"][i],
            ),
        )
