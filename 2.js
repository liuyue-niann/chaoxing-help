// 声明全局变量
let topic = [];

(async () => {
    try {
        const module = await import(chrome.runtime.getURL('topic.js'));
        topic = module.topic;
        console.log('✅ topic 模块加载成功:', topic);
    } catch (e) {
        console.error('❌ topic 模块加载失败:', e);
    }
})();
const style = document.createElement('style');
style.textContent = `
  .draggable-box {
    position: absolute;
    width: 180px;
    background-color: transparent !important;
    border: none !important;
    box-shadow: none !important;
    border-radius: 0 !important;
    left: 100px;
    top: 100px;
    cursor: grab;
    user-select: none;
    font-family: sans-serif;
    font-size: 12px;
    z-index: 9999;
  }
  .draggable-box .handle {
    background-color: transparent !important;
    padding: 6px;
    cursor: grab;
    font-weight: normal;
    border-bottom: none !important;
  }
  .draggable-box .content {
    padding: 6px;
    background-color: transparent !important;
  }
  .draggable-box .result {
    margin-top: 6px;
    background: transparent !important;
    border: none !important;
    padding: 4px;
    border-radius: 0;
    color: black;
    height: 70px;
    overflow: auto;
    resize: none;
    font-size: 12px;
    user-select: text;
  }
  input, button {
    background-color: transparent !important;
    border: 1px solid #aaa;
    color: black;
    background-color: transparent !important;
    border: none !important;
    box-shadow: none !important;
  }
`;

document.head.appendChild(style);

// 创建拖动框结构
const draggableBox = document.createElement('div');
draggableBox.className = 'draggable-box';

draggableBox.innerHTML = `
  <div class="handle">.</div>
  <div class="content " style=" min-width:0">
    <input type="text" id="input" style="width: 100px; height: 18px; font-size: 12px; color: black;">
    <button id="searchBtn" style="color: black; font-size: 12px;">  ..  </button>
    <div class="result" id="resultBox"></div>
  </div>
`;
document.body.appendChild(draggableBox);

// 获取 DOM 元素
const input = draggableBox.querySelector('#input');
const button = draggableBox.querySelector('#searchBtn');
const resultBox = draggableBox.querySelector('#resultBox');

// 发送消息事件
let apikey = "";
const apiUrl = 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions';

async function sendMsg(text) {
    resultBox.textContent = '...';
    input.value = ""
    const data = {
        model: "qwen-plus",
        messages: [
            { role: "system", content: "你是一个答题助手，用户会给你一个题目，你需要根据题目内容给出答案，如果是选择题、填空题、简答题等等就尽量返回精简，返回答案就行，但是如果是编程题、程序题需要返回程序代码,但不要返回```python 你要解决的程序题是这种题目通常是自动评测系统的输入输出格式要求比较严格，,使用python3"+"并且你可以在题库里搜索:"+topic },
            { role: "user", content: ` ${text}` }
        ]
    };
    // 写入文本到剪贴板的函数
    async function copyToClipboard(text) {
        try {
            // 使用 Clipboard API 写入文本
            await navigator.clipboard.writeText(text);
            console.log('内容已成功复制到剪贴板');
            return true;
        } catch (err) {
            console.error('复制失败:', err);
            return false;
        }
    }


    fetch(apiUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apikey}`,
        },
        body: JSON.stringify(data),
    })
        .then(res => res.json())
        .then(result => {
            let rst =result.choices?.[0]?.message?.content
            document.title= rst
            copyToClipboard(rst)
            resultBox.textContent = rst || '无结果';
        })
        .catch(err => {
            resultBox.textContent = '错误: ' + err;
        });
}

// 搜索事件监听
button.addEventListener('click', () => {
    sendMsg(input.value);
});
input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendMsg(input.value);
});
// 点击输入框时清空结果
input.addEventListener('focus', () => {
    resultBox.textContent = '';
});

// 拖动逻辑 - 只允许通过 handle 拖动整体框
let isDragging = false;
let offsetX, offsetY;
const handle = draggableBox.querySelector('.handle');

handle.addEventListener('mousedown', (e) => {
    isDragging = true;
    offsetX = e.clientX - draggableBox.offsetLeft;
    offsetY = e.clientY - draggableBox.offsetTop;
    draggableBox.style.cursor = 'grabbing';
    e.preventDefault(); // 防止选中
});

document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    draggableBox.style.left = `${e.clientX - offsetX}px`;
    draggableBox.style.top = `${e.clientY - offsetY}px`;
});

document.addEventListener('mouseup', () => {
    if (isDragging) {
        isDragging = false;
        draggableBox.style.cursor = 'grab';
    }
});

// Ctrl + O 显示/隐藏窗口
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key.toLowerCase() === 'o') {
        e.preventDefault();
        e.stopImmediatePropagation();
        draggableBox.style.display = (draggableBox.style.display === 'none' || draggableBox.style.display === '') ? 'block' : 'none';
    }
}, true);

// 解除全局禁止复制和选中的限制（如果有）
document.querySelectorAll('*').forEach(el => {
    el.style.userSelect = 'text';
    el.style.webkitUserSelect = 'text';
    el.style.MozUserSelect = 'text';
    el.style.msUserSelect = 'text';
});
document.addEventListener('selectstart', e => e.stopPropagation(), true);
document.addEventListener('copy', e => e.stopPropagation(), true);
document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'c') e.stopPropagation();
}, true);
document.addEventListener('contextmenu', e => e.stopPropagation(), true);
document.addEventListener('contextmenu', e => e.preventDefault(), true);
window.oncontextmenu = null;


document.addEventListener('keydown', async (e) => {
    if (e.key === 'F4' || (e.ctrlKey && e.key.toLowerCase() === 'p')) {
        e.preventDefault(); // 阻止默认行为（如浏览器快捷键）
        try {
            const text = await navigator.clipboard.readText();
            sendMsg(text);
        } catch (err) {
        }
    }
});

/**
 * 适配data属性的注入函数（针对当前DOM结构）
 * @param {string} ariaLabel - 题目元素的aria-label值（精确匹配）
 * @param {string} code - 要注入的代码
 */
function injectCodeByAriaLabel(ariaLabel, code) {
    // ariaLabel = "题目 " + ariaLabel + ". ";
    let tryCount = 0;
    const maxTries = 5;
    const interval = 500;
    const timer = setInterval(() => {
        try {
            // 1. 定位带目标aria-label的题目元素
            const targetElement = document.querySelector(`[aria-label="${ariaLabel}"]`);
            if (!targetElement) {
                throw new Error(`未找到aria-label="${ariaLabel}"的元素`);
            }

            // 2. 查找子元素中的编辑器容器（class=proceduralQue）
            const editorContainer = targetElement.querySelector('.proceduralQue');
            if (!editorContainer) {
                throw new Error(`未找到子元素编辑器容器（.proceduralQue）`);
            }

            // 3. 关键修复：从data属性提取编辑器ID（而非data-business-id）
            const businessId = editorContainer.getAttribute('data'); // 这里用data属性
            if (!businessId) {
                throw new Error(`编辑器容器缺少data属性（ID标识）`);
            }

            // 4. 获取编辑器实例并注入代码
            const editor = window.codeEditors && window.codeEditors[businessId];
            if (!editor || typeof editor.setValue !== 'function') {
                throw new Error(`未找到ID为${businessId}的编辑器实例`);
            }

            // 注入代码并刷新
            editor.setValue(code);
            editor.refresh();
            clearInterval(timer);
            console.log(`✅ 注入成功！编辑器ID：${businessId}`);
        } catch (error) {
            tryCount++;
            if (tryCount >= maxTries) {
                clearInterval(timer);
                console.error(`❌ 注入失败：${error.message}`);
            } else {
                console.log(`🔄 重试中（${tryCount}/${maxTries}）：${error.message}`);
            }
        }
    }, interval);
}

// let searchCodingList= async ()=>{
//
// const listDiv = document.getElementsByClassName("whiteDiv");
// let codingList;
// for (let listDivElement of listDiv) {
//   // 找到当前div下的h2标签
//   const h2Element = listDivElement.querySelector('h2');
//   if (h2Element) {
//     // 获取h2的文本内容（去除首尾空格）
//     const h2Text = h2Element.textContent.trim();
//     // 判断是否包含"程序题"（可根据需求改为精确匹配 ===）
//     if (h2Text.includes('程序题')) {
//       codingList=listDivElement
//       // 这里可以添加匹配后的处理逻辑
//     }
//   } else {
//
//   }
// }
// // 确保codingList是有效的DOM元素
// if (codingList && codingList.nodeType === 1) {
//   // 获取codingList下所有的div标签（包括子级、孙级等所有后代div）
//   const divs = codingList.querySelectorAll('div');
//   await divs.forEach((div, index) => {
//     // 获取当前div的aria-label属性值（若不存在则返回null）
//     const ariaLabel = div.getAttribute('aria-label');
//     // 打印结果（包含索引方便区分）
//     let titleMsg
//     if (ariaLabel!=null){
//       const pTags = div.querySelectorAll('p');
//       // 遍历所有p标签，获取文本内容
//       pTags.forEach((p, index) => {
//         // 去除文本首尾空格，避免空白字符干扰
//         const pText = p.textContent.trim();
//         titleMsg+=pText
//       });
//       }
//     if (ariaLabel!=null && ariaLabel.length!=0){
//       console.log(ariaLabel)
//         sendMsg(titleMsg)
//            const text =  navigator.clipboard.readText();
//         console.log(text)
//       injectCodeByAriaLabel(ariaLabel, text)
//     }
//   });
// }
//
//
// }
//
// searchCodingList()




// 定义核心函数（修复异步处理问题）
let searchCodingList = async () => {
    const listDiv = document.getElementsByClassName("whiteDiv");
    let codingList;

    // 查找包含"程序题"的容器
    for (let listDivElement of listDiv) {
        const h2Element = listDivElement.querySelector('h2');
        if (h2Element) {
            const h2Text = h2Element.textContent.trim();
            if (h2Text.includes('程序题')) {
                codingList = listDivElement;
                break; // 找到后退出循环，提高效率
            }
        }
    }

    // 处理找到的程序题容器
    if (codingList && codingList.nodeType === 1) {
        const divs = codingList.querySelectorAll('div');

        // 用 for...of 替代 forEach（支持异步等待）
        for (let [index, div] of divs.entries()) {
            const ariaLabel = div.getAttribute('aria-label');
            if (!ariaLabel || ariaLabel.length === 0) {
                continue; // 跳过无 aria-label 的 div
            }

            // 初始化 titleMsg（避免 undefined 拼接）
            let titleMsg = '';
            const pTags = div.querySelectorAll('p');
            pTags.forEach(p => {
                titleMsg += p.textContent.trim(); // 拼接 p 标签文本
            });

            console.log('找到题目 aria-label：', ariaLabel);
            await sendMsg(titleMsg); // 假设 sendMsg 已定义

            try {
                // 等待剪贴板读取完成（关键：用 await 获取文本）
                const text = await navigator.clipboard.readText();
                console.log('剪贴板内容：', text);
                injectCodeByAriaLabel(ariaLabel, text); // 注入代码
            } catch (err) {
                console.error('剪贴板读取失败：', err);
            }
        }
    } else {
        console.error('未找到包含"程序题"的容器');
    }
};

// // 监听 Ctrl+I 键盘事件（用户交互触发，符合剪贴板安全策略）
// document.addEventListener('keydown', async (event) => {
//   // 判断是否按下 Ctrl+I（event.ctrlKey 检测 Ctrl 键，event.key 检测 I 键）
//   if (event.ctrlKey && event.key.toLowerCase() === 'i') {
//     event.preventDefault(); // 阻止浏览器默认行为（如 Ctrl+I 的斜体功能）
//     console.log('检测到 Ctrl+I，执行处理...');
//     await searchCodingList(); // 执行函数
//   }
// });

document.addEventListener('keydown',async(event)=>{
    if (event.ctrlKey && event.key.toLowerCase() === 'i') {
        event.preventDefault(); // 阻止浏览器默认行为（如 Ctrl+I 的斜体功能）
        // 获取当前获得焦点的元素
        const active = document.activeElement;
        function findParentWithAriaLabel(el) {
            let current = el;
            while (current && current !== document) {
                if (current.hasAttribute && current.hasAttribute('aria-label')) {
                    return current; // 找到就返回
                }
                current = current.parentElement; // 向上走
            }
            return null; // 没找到
        }
        const target = findParentWithAriaLabel(active);
        if (target) {
            console.log('找到带 aria-label 的上层标签:', target);
            console.log('aria-label 值:', target.getAttribute('aria-label'));
            navigator.clipboard.readText()
                .then(text => {
                    injectCodeByAriaLabel( target.getAttribute('aria-label'),text)
                })
                .catch(err => {
                    console.error('无法读取剪贴板内容:', err);
                })
            injectCodeByAriaLabel( target.getAttribute('aria-label'),"111")
            return
        }
    }
} )