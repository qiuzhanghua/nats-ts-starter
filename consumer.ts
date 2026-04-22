import { connect } from "@nats-io/transport-node";
import { jetstream, jetstreamManager } from "@nats-io/jetstream";

async function main() {
  console.log("Connecting via TCP...");
  const nc = await connect({
    servers: "127.0.0.1:4222",
    timeout: 10000,
  });
  console.log("Connected!");

  const decoder = new TextDecoder();
  const js = jetstream(nc);
  const jsm = await jetstreamManager(nc);

  try {
    await jsm.streams.info("TEST-STREAM");
  } catch {
    await jsm.streams.add({ name: "TEST-STREAM", subjects: ["test.>"], storage: "file" });
    console.log("Stream created");
  }

  let consumer;
  try {
    consumer = await js.consumers.get("TEST-STREAM", "test-consumer");
  } catch {
    await jsm.consumers.add("TEST-STREAM", {
      durable_name: "test-consumer",
      ack_policy: "explicit",
    });
    console.log("Consumer created");
    consumer = await js.consumers.get("TEST-STREAM", "test-consumer");
  }

  const messages = await consumer.fetch({ batch: 1, expires: 10000 });
  for await (const msg of messages) {
    console.log(`Received: ${decoder.decode(msg.data)}`);
    msg.ack();
  }

  await nc.close();
}

main().catch(console.error);
