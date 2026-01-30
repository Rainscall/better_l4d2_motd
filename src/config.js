import * as utils from './utils'

const base = document.createElement('div');
const config = {
    entryNode: document.body,
    base: base,
    backend: {
        endpoint: '//192.140.166.155:88/backend',
    },
    qqGroup: {
        url: 'https://qm.qq.com/q/5VQIBzyzGE',
        name: '[✓✓✓✗] c5m1 求生中窝喵～',
        id: '1023058416'
    },
}

const entryNode = config.entryNode;
base.id = 'base';
base.classList.add('fullVh');

entryNode.appendChild(base);

utils.resize();
window.addEventListener('resize', e => {
    utils.resize();
});

export default config;