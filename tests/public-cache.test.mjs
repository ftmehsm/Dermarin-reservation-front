import { test, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";

const server = await createServer({ server: { middlewareMode: true }, appType: "custom" });
const { queryClient, publicKeys, invalidateCatalog, invalidateAvailability } =
  await server.ssrLoadModule("/src/lib/public-queries.ts");
after(async () => { queryClient.clear(); await server.close(); });

test("identical public queries share an in-flight request and reuse fresh data", async () => {
  let calls = 0;
  let finish;
  const options = {
    queryKey: publicKeys.services,
    staleTime: 300_000,
    queryFn: () => { calls++; return new Promise(resolve => { finish = resolve; }); },
  };
  const first = queryClient.fetchQuery(options);
  const second = queryClient.fetchQuery(options);
  assert.equal(calls, 1);
  finish(["service"]);
  assert.deepEqual(await Promise.all([first, second]), [["service"], ["service"]]);
  await queryClient.fetchQuery(options);
  assert.equal(calls, 1);
});

test("independent public queries start in parallel", async () => {
  const started = [];
  const finish = [];
  const fetch = key => queryClient.fetchQuery({
    queryKey: key,
    queryFn: () => { started.push(key); return new Promise(resolve => finish.push(resolve)); },
  });
  const result = Promise.all([fetch(publicKeys.clinic), fetch(publicKeys.specialists)]);
  assert.equal(started.length, 2);
  finish.forEach(resolve => resolve([]));
  await result;
});

test("catalog and availability invalidation mark the corresponding queries stale", async () => {
  const availability = [...publicKeys.availability, "service", "doctor", "day"];
  await queryClient.fetchQuery({ queryKey: availability, queryFn: async () => [] });
  invalidateAvailability();
  assert.equal(queryClient.getQueryState(availability).isInvalidated, true);
  assert.equal(queryClient.getQueryState(publicKeys.clinic).isInvalidated, false);
  invalidateCatalog();
  assert.equal(queryClient.getQueryState(publicKeys.services).isInvalidated, true);
  assert.equal(queryClient.getQueryState(publicKeys.specialists).isInvalidated, true);
});

test("failed requests do not create successful cached data", async () => {
  const key = ["test", "failure"];
  await assert.rejects(queryClient.fetchQuery({
    queryKey: key, retry: false, queryFn: async () => { throw new Error("temporary"); },
  }));
  assert.equal(queryClient.getQueryData(key), undefined);
});
test("fresh availability is reused until invalidated", async () => {
  const key = [...publicKeys.availability, "service-2", "doctor-2", "day"];
  let calls = 0;
  const options = { queryKey: key, staleTime: 45_000, queryFn: async () => ++calls };
  assert.equal(await queryClient.fetchQuery(options), 1);
  assert.equal(await queryClient.fetchQuery(options), 1);
  invalidateAvailability();
  assert.equal(await queryClient.fetchQuery(options), 2);
});

test("canceling an unused query aborts its signal", async () => {
  const key = ["test", "cancel"];
  let signal;
  const request = queryClient.fetchQuery({
    queryKey: key,
    queryFn: context => {
      signal = context.signal;
      return new Promise(() => {});
    },
  });
  const settled = request.catch(() => undefined);
  await queryClient.cancelQueries({ queryKey: key });
  await settled;
  assert.equal(signal.aborted, true);
  assert.equal(queryClient.getQueryData(key), undefined);
});
