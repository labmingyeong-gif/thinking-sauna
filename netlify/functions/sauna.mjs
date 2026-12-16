import { getStore } from "@netlify/blobs";

const ROOMS = ["locker", "hot", "dry", "steam", "scrub", "alt", "sleep", "bench"];
const ANSQ = { gate: 3, hot: 3, dry: 3, steam: 2, scrub: 2, alt: 2, sleep: 2 };
const VERBS = ["지휘한다", "페어링한다", "판을 같이 짠다", "같이 반죽한다", "그냥 쓴다"];

function todayKST() {
  return new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
}

export default async (req) => {
  const store = getStore("sauna");
  const day = todayKST();
  const key = "day-" + day;
  const data = (await store.get(key, { type: "json" })) || { date: day, rooms: {}, verbs: {}, answers: {} };
  data.answers = data.answers || {};

  if (req.method === "POST") {
    let body = {};
    try { body = await req.json(); } catch {}
    if (body.type === "visit" && ROOMS.includes(body.room)) {
      data.rooms[body.room] = (data.rooms[body.room] || 0) + 1;
    } else if (body.type === "verb" && VERBS.includes(body.verb)) {
      data.verbs[body.verb] = (data.verbs[body.verb] || 0) + 1;
    } else if (body.type === "answer" && ANSQ[body.q] && Number.isInteger(body.a) && body.a >= 0 && body.a < ANSQ[body.q]) {
      const q = (data.answers[body.q] = data.answers[body.q] || {});
      q[body.a] = (q[body.a] || 0) + 1;
    } else {
      return new Response("bad request", { status: 400 });
    }
    await store.setJSON(key, data);
  }
  return Response.json(data, { headers: { "cache-control": "no-store" } });
};

export const config = { path: "/api/sauna" };
