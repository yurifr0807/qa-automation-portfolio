import http from "k6/http";
import { check } from "k6";

const baseUrl = __ENV.BASE_URL || "http://127.0.0.1:4174";

export const options = {
  stages: [
    { duration: "10s", target: 2 },
    { duration: "20s", target: 5 },
    { duration: "10s", target: 0 },
  ],
  thresholds: {
    http_req_failed: ["rate<0.02"],
    http_req_duration: ["p(95)<5000"],
  },
};

export default function () {
  const id = `k6-load-${__VU}`;
  const payload = JSON.stringify({ id, title: "Synthetic load document", type: "invoice" });
  const headers = { headers: { "Content-Type": "application/json" }, tags: { name: "create" } };
  const create = http.post(`${baseUrl}/api/documents`, payload, headers);
  check(create, { "create returns 201": (response) => response.status === 201 });
  const list = http.get(`${baseUrl}/api/documents`, { tags: { name: "list" } });
  check(list, { "list returns 200": (response) => response.status === 200 });
  const deleted = http.del(`${baseUrl}/api/documents/${id}`, { tags: { name: "delete" } });
  check(deleted, { "delete returns 200": (response) => response.status === 200 });
}
