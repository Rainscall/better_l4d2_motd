import config from '../config';
import { menu } from './menu';
import { formatNumber, myFetch } from '../utils';
import QRCode from "qrcode";

export async function home() {
    let container = document.createElement('div');
    let card = document.createElement('div');
    let subtitle = document.createElement('h2');
    let title = document.createElement('h2');
    let text = document.createElement('div');
    let qqGroupBase = document.createElement('div');
    let header = document.createElement('header');
    let menuIcon = document.createElement('div');

    menuIcon.classList.add('headerButtom');
    menuIcon.classList.add('icon-menu');

    menuIcon.addEventListener('click', menu);

    container.classList.add('fullVh');
    container.classList.add('cardContainer');
    card.id = 'card';
    card.classList.add('shadowBorder');

    title.innerText = '欢迎来到少女波子汽水';
    title.classList.add('title');

    subtitle.innerText = 'Steam组: Imaginari';
    subtitle.classList.add('subtitle');

    text.innerHTML = `
    <a href='https://steamcommunity.com/groups/imaginari'>steam组链接</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
    <a href='http://111.180.189.36:88/maplist.html' class='upRight'>三方图支持列表</a><br />
    `
    text.classList.add('text');

    qqGroupBase.classList.add('qqGroupBase');

    let left = document.createElement('div');
    let right = document.createElement('div');
    let qrCode = document.createElement('div');

    qrCode.classList.add('qrCode')

    qqGroupBase.appendChild(left)
    qqGroupBase.appendChild(right)


    QRCode.toString(config.qqGroup.url, {
        type: 'svg',
        margin: 5,
        color: {
            dark: '#000',  // 点的颜色
            light: '#ffffff00'  // 背景颜色
        }
    }).then(e => {
        qrCode.innerHTML = e
        let t = null;
        resizer();
        window.addEventListener('resize', () => {
            if (t !== null) {
                clearTimeout(t);
            }
            t = setTimeout(resizer, 50);
        });
        function resizer() {
            if (card.clientHeight + card.offsetTop + document.body.clientWidth * 0.3 > document.body.clientWidth) {
                card.style.removeProperty('marginLeft');
                card.style.margin = '1rem';
                return;
            }
            card.style.removeProperty('margin');
            if (card.offsetTop < 16) {
                card.style.margin = `1rem`;
            } else {
                card.style.marginLeft = `${card.offsetTop}px`;
            }
        }
    })

    left.appendChild(qrCode)

    right.innerHTML = `
    <div>
        <div>${config.qqGroup.name}</div>
        <div>${config.qqGroup.id}</div>
        <div>使用 QQ 扫描二维码加入</div>
        <div><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 32 32"><path fill="currentColor" d="M28.527 20.047a57 57 0 0 0-1.068-3.02l-1.443-3.595c.005-.041.02-.744.02-1.115C26.036 6.177 23.136 0 16 0S5.964 6.177 5.964 12.323c0 .365.02 1.073.02 1.115l-1.443 3.593q-.576 1.493-1.068 3.016c-1.359 4.38-.921 6.193-.583 6.235c.719.083 2.803-3.297 2.803-3.297c0 1.959 1.009 4.516 3.192 6.36c-.812.249-1.817.64-2.459 1.115c-.577.427-.505.859-.4 1.036c.457.771 7.843.489 9.973.251c2.136.239 9.521.52 9.979-.251c.104-.177.177-.609-.4-1.036c-.647-.475-1.647-.865-2.464-1.115c2.183-1.849 3.192-4.407 3.192-6.365c0 0 2.084 3.385 2.803 3.297c.339-.036.776-1.855-.583-6.229zM16.88 6.464c.052-1.407.88-2.505 1.849-2.464c.968.041 1.708 1.213 1.656 2.62c-.052 1.401-.88 2.505-1.849 2.459c-.963-.043-1.708-1.215-1.656-2.615M13.271 4c.969-.041 1.797 1.057 1.849 2.464c.052 1.4-.693 2.572-1.656 2.615c-.969.047-1.797-1.057-1.849-2.459c-.052-1.407.688-2.579 1.656-2.62m-3.375 7.057c.255-.573 2.859-1.208 6.088-1.208h.032c3.224 0 5.833.635 6.088 1.208a.15.15 0 0 1 .021.083a.2.2 0 0 1-.037.111c-.219.317-3.109 1.889-6.067 1.889h-.037c-2.963 0-5.853-1.572-6.072-1.889a.18.18 0 0 1-.016-.193zm13.896 11.495c-.297 4.907-3.204 7.984-7.699 8.032h-.181c-4.496-.048-7.407-3.125-7.699-8.032c-.109-1.797 0-3.323.193-4.573q.64.133 1.281.235v4.677s2.208.448 4.421.136V18.73c.651.036 1.281.052 1.875.041h.032c2.239.032 4.953-.271 7.577-.792c.199 1.251.303 2.776.199 4.573zM13.973 7.74c.417-.057.724-.547.677-1.1c-.047-.557-.416-.963-.839-.905c-.416.052-.724.547-.676 1.099s.416.959.837.907zm5.334-.865c.105.047.292.057.387-.192c.047-.131.031-.224-.016-.287c-.032-.047-.177-.156-.495-.235c-1.204-.297-1.787.511-1.871.661c-.057.099-.015.24.073.308c.088.067.188.047.24-.011c.771-.839 1.615-.276 1.681-.245z"/></svg></div>
    </div>
    `

    header.appendChild(title);
    header.appendChild(subtitle);
    header.appendChild(menuIcon);
    card.appendChild(header);
    card.appendChild(text);
    card.appendChild(qqGroupBase);
    container.appendChild(card)
    config.base.appendChild(container);

    myFetch(`${config.backend.endpoint}/getTotalZombieKill`)
        .then(r => r.json())
        .then(r => {
            if (r.status != 'SUCCESS') {
                return;
            }
            text.innerHTML += `击杀总数：${formatNumber(r.message)}`;
        })
        .catch(e => {
            console.error(e);
        })
}