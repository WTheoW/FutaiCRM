const { chromium } = require("playwright-core");
(async () => {
  const server = require("child_process").spawn(
    process.execPath,
    ["server.cjs"],
    { env: { ...process.env, PORT: "3198", CRM_DB: ":memory:" } },
  );
  try {
    await new Promise((ok, bad) => {
      server.stdout.once("data", ok);
      server.once("exit", () => bad(Error("test server failed")));
    });
    const b = await chromium.launch({ channel: "chrome" });
    try {
      const p = await b.newPage({ viewport: { width: 1366, height: 850 } });
      p.setDefaultTimeout(3500);
      p.on("pageerror", console.error);
      await p.goto("http://127.0.0.1:3198");
      await p.waitForSelector(".metric");
      const click = (s) => p.getByText(s, { exact: true }).first().click(),
        fill = (s, v) =>
          p
            .locator(".form label")
            .filter({ hasText: s })
            .first()
            .locator("input,textarea")
            .fill(v),
        save = async () => {
          await click("保存");
          await p.locator(".modal").waitFor({ state: "hidden" });
        };
      let name = "Test" + Date.now();
      await click("销售线索");
      await click("新建线索");
      await fill("公司名称", name);
      await fill("联系人", "Ted");
      await save();
      await click(name);
      await click("转为客户");
      await click("客户管理");
      await click(name);
      await click("+ 跟进");
      await fill("跟进内容", "sample sent");
      await fill("下次跟进", "2027-01-15");
      await save();
      await click(name);
      await click("+ 商机");
      await fill("商机名称", name + "deal");
      await fill("预计金额", "3900");
      await save();
      await click("商机管理");
      await click(name + "deal");
      await click("生成报价");
      await save();
      await click("报价管理");
      await click(name + "deal");
      await click("转为订单");
      await save();
      await click("订单管理");
      await click(name + "deal");
      await click("登记回款");
      await fill("回款金额", "4000");
      await click("保存");
      await p.getByText("订单已取消或超过待收金额").waitFor();
      await fill("回款金额", "900");
      await save();
      await p.reload();
      await click("订单管理");
      await click(name + "deal");
      await p.getByText("$3,000", { exact: true }).last().waitFor();
      await p.keyboard.press("Escape");
      for (let btn of await p.locator("nav button").all()) await btn.click();
      await click("工作台");
      await p.setViewportSize({ width: 390, height: 844 });
      await p.locator("header button").first().click();
      if (await p.evaluate(() => document.body.scrollWidth > innerWidth))
        throw Error("mobile overflow");
      await p.setViewportSize({ width: 1440, height: 930 });
      await p.locator("header button").first().click();
      await click("商机管理");
      await click("看板");
      await p
        .locator(".board>div")
        .nth(4)
        .getByText(name + "deal")
        .waitFor();
      await click("客户管理");
      await click(name);
      await click("移入公海");
      await click("客户公海");
      await click(name);
      await click("领取客户");
      await click("客户管理");
      await click(name);
      await p.keyboard.press("Escape");
      await click("待办事项");
      await click("跟进 " + name);
      await click("完成任务");
      await p.locator(".modal").waitFor({ state: "hidden" });
      console.log("passed");
    } finally {
      await b.close();
    }
  } finally {
    server.kill();
  }
})();

