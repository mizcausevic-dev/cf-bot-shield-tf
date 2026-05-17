import { payload, summary } from "../src/services/botShieldService";

console.log("cf-bot-shield-tf demo");
console.log(JSON.stringify(summary(), null, 2));
console.log(JSON.stringify(payload().ruleLane, null, 2));
