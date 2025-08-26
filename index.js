import axios from "axios";
import dotenv from "dotenv";

dotenv.config({ path: "./.env" });

async function sendRequest(amount) {
  const response = await axios({
    method: "post",
    url: "https://stake.com/_api/casino/dice/roll",
    headers: {
      accept: "*/*",
      "accept-language": "en-US,en;q=0.9",
      "content-type": "application/json",
      cookie: process.env.COOKIE,
      origin: "https://stake.com",
      priority: " u=1, i",
      referer: " https://stake.com/casino/games/dice",
      "sec-ch-ua": `"Not;A=Brand";v="99", "Google Chrome";v="139", "Chromium";v="139"`,
      "sec-ch-ua-mobile": "?1",
      "sec-ch-ua-platform": `"Android"`,
      "sec-fetch-dest": "empty",
      "sec-fetch-mode": "cors",
      "sec-fetch-site": "same-origin",
      "user-agent":
        "Mozilla/5.0 (Linux; Android 6.0; Nexus 5 Build/MRA58N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Mobile Safari/537.36",
      "x-access-token": process.env.XACCESSTOKEN,
      "x-lockdown-token": process.env.XLOCKDOWNTOKEN,
    },
    data: {
      target: 50.5,
      condition: "above",
      identifier: "ttCvz10VEQqI9b_NvdxNV",
      amount: `${amount}`,
      currency: "btc",
    },
  });

  return response.data.data;
}

const DEFAULT_AMOUNT = 0.01;
async function main() {
  let amount = DEFAULT_AMOUNT;
  let lossInARow = 0;
  while (1) {
    const response = await sendRequest(amount);
    try {
      if (response.diceRoll.state.roll < 50.5) {
        console.log("lost");
        lossInARow++;
        amount = amount * 2;
      } else {
        console.log("won");
        lossInARow = 0;
        amount = DEFAULT_AMOUNT;
      }
      await new Promise((resolve) => setTimeout(resolve, 100));

      if (lossInARow > 13) {
        console.log("we are stopping because of limited liquidity");
        process.exit(0);
      }
    } catch (error) {
      console.log(error);
    }
  }
}
