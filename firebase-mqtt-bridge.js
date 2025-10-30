import mqtt from "mqtt";
import admin from "firebase-admin";

admin.initializeApp({
  credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE)),
  databaseURL: "https://YOUR_PROJECT.firebaseio.com"
});

const db = admin.database();
const mqttClient = mqtt.connect({
  host: process.env.MQTT_HOST,
  port: 8883,
  username: process.env.MQTT_USER,
  password: process.env.MQTT_PASS,
  protocol: "mqtts"
});

mqttClient.on("connect", () => console.log("✅ MQTT Connected"));

db.ref("desk_items").on("child_changed", (snap) => {
  const mac = snap.val().mac;
  console.log("📡 Firebase → MQTT:", mac);
  mqttClient.publish("desk/config/set_tag", mac);
});
