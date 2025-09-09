import prompt from "prompt";
import PromptSchemaMain from "./prompts-schema/prompt-schema-main.js";
import createQrCode from "./services/qr-code/create.js";
import createPassword from "./services/password/create.js";
import dotenv from "dotenv";
dotenv.config();

async function main() {
  prompt.get(PromptSchemaMain, async (err, result) => {
    if (err) {
      console.log(err);
    }
    if (result.select == 1) {
      await createQrCode();
    }
    if (result.select == 2) {
      await createPassword();
    }
  });

  prompt.start();
}

main();
