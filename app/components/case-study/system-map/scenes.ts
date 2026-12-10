// The four Solaris problems, each a request played through the system, before and after the fix.
// Steps checked against the code: P1 SynchronousLeadNotifier (before) and OutboxLeadNotifier, OutboxProcessor (after);
// P2 the p2-before tag's Task.Run around the Hangfire enqueue; P3 the p3-before check-then-insert and the partial unique
// index; P4 the p4-before AnyAsync-then-Add and INSERT … ON CONFLICT DO NOTHING. Every figure is the measured one.

import { GREEN, RED, type SceneConfig, sleep, WHITE } from "./engine";

export type SceneId = "p1" | "p2" | "p3" | "p4";

export const SCENES = {
  p1: {
    aria: "One quote request through the browser, the API, PostgreSQL and the mail server",
    left: ["Browser", "quote form"],
    db: "leads · outbox",
    mail: "2 s an email",
    metric: "The visitor waits (p95)",
    kind: "clock",
    async before(a, id) {
      a.clock(6300, 4031, 0);
      a.mark(["left", "api"]);
      a.say("The browser sends the quote", "POST /api/leads");
      await a.travel("LA", GREEN, 600);
      if (!a.ok(id)) return;
      a.mark(["api", "db"]);
      a.say("The API saves the lead", "INSERT lead");
      await a.travel("AD", GREEN, 450);
      a.rows(["g"]);
      await a.travel("AD", GREEN, 450, { reverse: true });
      if (!a.ok(id)) return;
      for (const t of ["The API sends the first email and waits", "…then the second, and waits again"]) {
        a.mark("api");
        a.add("mail", "slow");
        a.say(t, "the mail server takes 2 s an email");
        await a.travel("AM", WHITE, 400, { r: 5 });
        if (!a.ok(id)) return;
        await a.sending(1700);
        if (!a.ok(id)) return;
      }
      a.mark(["api", "left"]);
      a.say("Only now does the browser get its answer");
      await a.travel("LA", GREEN, 600, { reverse: true });
      if (!a.ok(id)) return;
      this.end.before(a);
    },
    async after(a, id) {
      a.clock(780, 23.6, 1);
      a.mark(["left", "api"]);
      a.say("The browser sends the quote", "POST /api/leads");
      await a.travel("LA", GREEN, 200);
      if (!a.ok(id)) return;
      a.mark(["api", "db"]);
      a.say("The lead and its two emails are saved in one transaction", "INSERT lead + 2 outbox rows");
      await a.travel("AD", GREEN, 190);
      a.rows(["g", "w", "w"]);
      await a.travel("AD", GREEN, 190, { reverse: true });
      if (!a.ok(id)) return;
      a.mark(["api", "left"]);
      a.say("The browser gets its answer right away");
      await a.travel("LA", GREEN, 200, { reverse: true });
      if (!a.ok(id)) return;
      a.result("23.6 ms", "good");
      a.mark();
      await sleep(1000);
      if (!a.ok(id)) return;
      a.later(true);
      a.mark(["db", "mail"]);
      a.say("Later, a dispatcher claims the due emails and sends them", "FOR UPDATE SKIP LOCKED");
      await Promise.all([a.travel("DM", WHITE, 900, { r: 5 }), sleep(250).then(() => a.travel("DM", WHITE, 900, { r: 5 }))]);
      if (!a.ok(id)) return;
      a.rows(["g"]);
      await a.sending(1000);
      if (!a.ok(id)) return;
      this.end.after(a);
    },
    end: {
      before(a) {
        a.rows(["g"]);
        a.mark();
        a.result("4,031 ms", "bad");
        a.say("The answer came after both emails", "measured p95 · k6 at 10 requests/s");
      },
      after(a) {
        a.rows(["g"]);
        a.later(true);
        a.mark();
        a.result("23.6 ms", "good");
        a.say("The visitor never waited for the emails", "measured p95 · sent at least once, retried for 24 h");
      },
    },
  },

  p2: {
    aria: "A quote request when the API is killed mid-way",
    left: ["Browser", "quote form"],
    db: "leads · jobs · outbox",
    mail: "sends the emails",
    metric: "Emails lost · 9 fault runs",
    kind: "metric",
    async before(a, id) {
      a.mark(["left", "api"]);
      a.say("A quote arrives during a burst of requests", "POST /api/leads");
      await a.travel("LA", GREEN, 500);
      if (!a.ok(id)) return;
      a.mark(["api", "db"]);
      a.say("The API saves the lead and answers", "INSERT lead");
      await a.travel("AD", GREEN, 400);
      a.rows(["g"]);
      await a.travel("LA", GREEN, 400, { reverse: true });
      if (!a.ok(id)) return;
      a.mark(["api", "db"]);
      a.say("Then, in the background, it queues the two email jobs. The first is stored", "Task.Run → Hangfire enqueue");
      await a.travel("AD", WHITE, 450, { r: 5 });
      a.rows(["g", "w"]);
      if (!a.ok(id)) return;
      a.say("The API is killed before the second is stored", "kill -9");
      void a.travel("AD", WHITE, 700, { r: 5, stop: 0.35 });
      await sleep(250);
      a.mark();
      a.add("api", "down");
      await sleep(900);
      if (!a.ok(id)) return;
      a.mark(["db", "mail"]);
      a.say("The stored job is sent later. The other was never stored, so nothing can retry it");
      await a.travel("DM", WHITE, 900, { r: 5 });
      a.rows(["g"]);
      if (!a.ok(id)) return;
      this.end.before(a);
    },
    async after(a, id) {
      a.mark(["left", "api"]);
      a.say("A quote arrives during a burst of requests", "POST /api/leads");
      await a.travel("LA", GREEN, 500);
      if (!a.ok(id)) return;
      a.mark(["api", "db"]);
      a.say("The lead and both emails are saved in one transaction", "INSERT lead + 2 outbox rows");
      await a.travel("AD", GREEN, 400);
      a.rows(["g", "w", "w"]);
      await a.travel("LA", GREEN, 400, { reverse: true });
      if (!a.ok(id)) return;
      a.mark();
      a.add("api", "down");
      a.say("The API is killed", "kill -9");
      await sleep(1300);
      if (!a.ok(id)) return;
      a.rm("api", "down");
      a.later(true);
      a.mark(["db", "mail"]);
      a.say("Both emails were already stored, so the dispatcher sends them", "the outbox: a saved lead always has its emails");
      await Promise.all([a.travel("DM", WHITE, 900, { r: 5 }), sleep(250).then(() => a.travel("DM", WHITE, 900, { r: 5 }))]);
      a.rows(["g"]);
      if (!a.ok(id)) return;
      this.end.after(a);
    },
    end: {
      before(a) {
        a.rows(["g"]);
        a.mark();
        a.result("1<small>in 1 of 9 runs, the kill landed in this gap</small>", "bad");
        a.say("One email lost: its job was never stored", "the other runs lost none");
      },
      after(a) {
        a.rows(["g"]);
        a.later(true);
        a.mark();
        a.result("0<small>in all 9 runs</small>", "good");
        a.say("Nothing lost: the emails are saved with the lead", "delivery is at least once, not exactly once");
      },
    },
  },

  p3: {
    aria: "Two identical quote requests at the same moment",
    left: ["Two requests", "at the same moment"],
    db: "leads",
    mail: null,
    metric: "Rounds with duplicate leads",
    kind: "metric",
    async before(a, id) {
      a.mark(["left", "api"]);
      a.say("The same form arrives twice, at the same moment", "a double-click, a browser retry");
      void a.travel("LA", GREEN, 600);
      await a.travel("LA", GREEN, 650, { r: 6 });
      if (!a.ok(id)) return;
      a.mark(["api", "db"]);
      a.say("Each asks: is there already a lead for this address? Both are told no", "if exists … else insert");
      void a.travel("AD", GREEN, 450);
      await a.travel("AD", GREEN, 480, { r: 6 });
      void a.travel("AD", GREEN, 450, { reverse: true });
      await a.travel("AD", GREEN, 480, { reverse: true, r: 6 });
      if (!a.ok(id)) return;
      a.say("So both insert", "INSERT lead · INSERT lead");
      void a.travel("AD", GREEN, 450);
      await a.travel("AD", RED, 480, { r: 6 });
      a.rows(["g", "r"]);
      a.pop("2 leads", RED);
      if (!a.ok(id)) return;
      await sleep(400);
      this.end.before(a);
    },
    async after(a, id) {
      a.mark(["left", "api"]);
      a.say("The same form arrives twice, at the same moment", "a double-click, a browser retry");
      void a.travel("LA", GREEN, 600);
      await a.travel("LA", GREEN, 650, { r: 6 });
      if (!a.ok(id)) return;
      a.mark(["api", "db"]);
      a.say("Both insert. A partial unique index lets only one in", "one open lead per address");
      void a.travel("AD", GREEN, 450);
      await a.travel("AD", GREEN, 480, { r: 6, stop: 0.9 });
      a.rows(["g"]);
      a.pop("1 lead", GREEN);
      if (!a.ok(id)) return;
      a.mark(["api", "left"]);
      a.say("The second request is answered with the existing lead");
      void a.travel("LA", GREEN, 500, { reverse: true });
      await a.travel("LA", GREEN, 550, { reverse: true, r: 6 });
      if (!a.ok(id)) return;
      this.end.after(a);
    },
    end: {
      before(a) {
        a.rows(["g", "r"]);
        a.pop("2 leads", RED);
        a.mark();
        a.result("20 of 20<small>rounds of 50 identical requests</small>", "bad");
        a.say("Every round made duplicates", "the edits half (lost updates) is in the bars");
      },
      after(a) {
        a.rows(["g"]);
        a.pop("1 lead", GREEN);
        a.mark();
        a.result("0<small>rounds with a duplicate</small>", "good");
        a.say("One lead per address, however many arrive", "the edits half: a stale edit gets a 409");
      },
    },
  },

  p4: {
    aria: "A storm of readings from the devices into PostgreSQL",
    left: ["1,000 devices", "a reading every 15 min"],
    db: "energy_readings",
    mail: null,
    metric: "Readings stored a second",
    kind: "metric",
    async before(a, id) {
      a.mark(["left", "api"]);
      a.say("A backfill storm: batches of readings, some sent twice", "retried batches");
      for (let i = 0; i < 4; i++) {
        void a.travel("LA", GREEN, 600, { square: true, r: 6 });
        await sleep(160);
      }
      await sleep(500);
      if (!a.ok(id)) return;
      a.mark(["api", "db"]);
      a.say("For each reading: a duplicate check, then an insert, one row at a time", "AnyAsync, then Add");
      const got: string[] = [];
      for (let i = 0; i < 14; i++) {
        const dup = i === 6 || i === 11;
        await a.travel("AD", dup ? RED : GREEN, 220, { r: 4 });
        got.push(dup ? "r" : "g");
        a.rows(got);
        if (!a.ok(id)) return;
      }
      a.say("Retried readings racing their first copy slip past the check", "duplicates stored");
      await sleep(500);
      this.end.before(a);
    },
    async after(a, id) {
      a.mark(["left", "api"]);
      a.say("The same storm", "retried batches");
      for (let i = 0; i < 4; i++) {
        void a.travel("LA", GREEN, 600, { square: true, r: 6 });
        await sleep(160);
      }
      await sleep(500);
      if (!a.ok(id)) return;
      a.mark(["api", "db"]);
      a.say("Each batch is one statement, keyed on the reading", "INSERT … ON CONFLICT DO NOTHING");
      await a.travel("AD", GREEN, 500, { square: true, r: 9 });
      a.rows(Array(8).fill("g"));
      await a.travel("AD", GREEN, 500, { square: true, r: 9 });
      a.rows(Array(16).fill("g"));
      if (!a.ok(id)) return;
      a.say("A retried batch adds nothing: every reading is already there", "ON CONFLICT DO NOTHING");
      await a.travel("AD", WHITE, 500, { square: true, r: 9, stop: 0.92 });
      a.pop("0 duplicates", GREEN);
      if (!a.ok(id)) return;
      await sleep(300);
      this.end.after(a);
    },
    end: {
      before(a) {
        a.rows(["g", "g", "g", "g", "g", "g", "r", "g", "g", "g", "g", "r", "g", "g"]);
        a.mark();
        a.result("9,640/s<small>and 502 duplicates stored</small>", "bad");
        a.say("A row at a time, and duplicates got in", "a simulated storm from 1,000 devices");
      },
      after(a) {
        a.rows(Array(16).fill("g"));
        a.pop("0 duplicates", GREEN);
        a.mark();
        a.result("38,145/s<small>and 0 duplicates</small>", "good");
        a.say("A batch at a time, each reading stored once", "the fleet view is in the bars");
      },
    },
  },
} satisfies Record<SceneId, SceneConfig>;
