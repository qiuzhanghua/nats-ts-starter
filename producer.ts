import { connect, StringCodec } from "nats.ws";

async function main() {
  console.log("Connecting via WebSocket...");
  const nc = await connect({
    servers: "ws://127.0.0.1:4223",
    timeout: 20000,
  });
  console.log("Connected!");

  const codec = StringCodec();
  const js = nc.jetstream();
  const jsm = await nc.jetstreamManager();

  try {
    await jsm.streams.info("TEST-STREAM");
  } catch {
    await jsm.streams.add({ name: "TEST-STREAM", subjects: ["test.>"], storage: "file" });
    console.log("Stream created");
  }

  const pa = await js.publish("test.subject", codec.encode("Hello!"));
  console.log(`Published, sequence: ${pa?.seq}`);

  await nc.close();
}

main().catch(console.error);
