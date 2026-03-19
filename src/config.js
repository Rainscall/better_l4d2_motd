import * as utils from "./utils";

const base = document.createElement("div");
const config = {
  entryNode: document.body,
  base: base,
  backend: {
    endpoint: "//192.140.166.155:88/backend",
  },
  adArea: {
    url: "https://www.kitasoda.com",
    name: "服务器网站",
    id: "www.kitasoda.com",
  },
};

const entryNode = config.entryNode;
base.id = "base";
base.classList.add("fullVh");

entryNode.appendChild(base);

utils.resize();
window.addEventListener("resize", (e) => {
  utils.resize();
});

export default config;
