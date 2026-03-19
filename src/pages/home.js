import config from "../config";
import { menu } from "./menu";
import { formatNumber, myFetch } from "../utils";
import QRCode from "qrcode";

export async function home() {
  let container = document.createElement("div");
  let card = document.createElement("div");
  let subtitle = document.createElement("h2");
  let title = document.createElement("h2");
  let text = document.createElement("div");
  let adAreaBase = document.createElement("div");
  let header = document.createElement("header");
  let menuIcon = document.createElement("div");

  menuIcon.classList.add("headerButtom");
  menuIcon.classList.add("icon-menu");

  menuIcon.addEventListener("click", menu);

  container.classList.add("fullVh");
  container.classList.add("cardContainer");
  card.id = "card";
  card.classList.add("shadowBorder");

  title.innerText = "欢迎来到少女波子汽水";
  title.classList.add("title");

  subtitle.innerText = "Steam组: Imaginari";
  subtitle.classList.add("subtitle");

  text.innerHTML = `
    <a href='https://steamcommunity.com/groups/imaginari'>steam组链接</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
    <a href='http://111.180.189.36:88/maplist.html' class='upRight'>三方图支持列表</a><br />
    `;
  text.classList.add("text");

  adAreaBase.classList.add("adAreaBase");

  let left = document.createElement("div");
  let right = document.createElement("div");
  let qrCode = document.createElement("div");

  qrCode.classList.add("qrCode");

  adAreaBase.appendChild(left);
  adAreaBase.appendChild(right);

  QRCode.toString(config.adArea.url, {
    type: "svg",
    margin: 5,
    color: {
      dark: "#000", // 点的颜色
      light: "#ffffff00", // 背景颜色
    },
  }).then((e) => {
    qrCode.innerHTML = e;
    let t = null;
    resizer();
    window.addEventListener("resize", () => {
      if (t !== null) {
        clearTimeout(t);
      }
      t = setTimeout(resizer, 50);
    });
    function resizer() {
      if (
        card.clientHeight + card.offsetTop + document.body.clientWidth * 0.3 >
        document.body.clientWidth
      ) {
        card.style.removeProperty("marginLeft");
        card.style.margin = "1rem";
        return;
      }
      card.style.removeProperty("margin");
      if (card.offsetTop < 16) {
        card.style.margin = `1rem`;
      } else {
        card.style.marginLeft = `${card.offsetTop}px`;
      }
    }
  });

  left.appendChild(qrCode);

  right.innerHTML = `
    <div>
        <div>${config.adArea.name}</div>
        <div>${config.adArea.id}</div>
        <div>也可扫描二维码打开</div>
        <div><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><path fill="currentColor" d="M19 2H9a3 3 0 0 0-3 3v1H5a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-1h1a3 3 0 0 0 3-3V5a3 3 0 0 0-3-3m-3 17a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-7h12Zm0-9H4V9a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1Zm4 5a1 1 0 0 1-1 1h-1V9a3 3 0 0 0-.18-1H20Zm0-9H8V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1Z"/></svg></div>
    </div>
    `;

  header.appendChild(title);
  header.appendChild(subtitle);
  header.appendChild(menuIcon);
  card.appendChild(header);
  card.appendChild(text);
  card.appendChild(adAreaBase);
  container.appendChild(card);
  config.base.appendChild(container);

  myFetch(`${config.backend.endpoint}/getTotalZombieKill`)
    .then((r) => r.json())
    .then((r) => {
      if (r.status != "SUCCESS") {
        return;
      }
      text.innerHTML += `击杀总数：${formatNumber(r.message)}`;
    })
    .catch((e) => {
      console.error(e);
    });
}
