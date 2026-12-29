import http from "k6/http";
import { check } from "k6";

const baseUrl = __ENV.BASE_URL || "http://127.0.0.1:4174";

export const options = {
  vus: 1,
  duration: "10s",
  thresholds: {
    http_req_failed: ["rate<0.02"],
    http_req_duration: ["p(95)<5000"],
  },
};

export default function () {
  const id = `k6-smoke-${__VU}`;
  const payload = JSON.stringify({ id, title: "Synthetic smoke document", type: "report" });
  const headers = { headers: { "Content-Type": "application/json" }, tags: { name: "create" } };
  const create = http.post(`${baseUrl}/api/documents`, payload, headers);
  check(create, { "create returns 201": (response) => response.status === 201 });
  const read = http.get(`${baseUrl}/api/documents/${id}`, { tags: { name: "read" } });
  check(read, { "read returns 200": (response) => response.status === 200 });
  const deleted = http.del(`${baseUrl}/api/documents/${id}`, { tags: { name: "delete" } });
  check(deleted, { "delete returns 200": (response) => response.status === 200 });
}
